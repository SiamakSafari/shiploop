-- ShipLoop v1 Migration
-- Run this in Supabase SQL Editor
-- 4 tables only: profiles, projects, ship_logs, checklist_items

-- ============================================
-- 1. PROFILES (extends auth.users)
-- ============================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  twitter_handle TEXT,
  github_handle TEXT,
  website_url TEXT,
  plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro')),
  streak_current INTEGER DEFAULT 0,
  streak_last_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- 2. PROJECTS
-- ============================================
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  url TEXT,
  repo_url TEXT,
  status TEXT DEFAULT 'idea' CHECK (status IN ('idea', 'building', 'launched', 'growing', 'dead')),
  is_public BOOLEAN DEFAULT false,
  launched_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_projects_user_id ON public.projects(user_id);
CREATE INDEX idx_projects_status ON public.projects(status);

-- ============================================
-- 3. SHIP LOGS
-- ============================================
CREATE TABLE IF NOT EXISTS public.ship_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ship_logs_project_id ON public.ship_logs(project_id);
CREATE INDEX idx_ship_logs_user_id ON public.ship_logs(user_id);
CREATE INDEX idx_ship_logs_created_at ON public.ship_logs(created_at DESC);

-- ============================================
-- 4. CHECKLIST ITEMS
-- ============================================
CREATE TABLE IF NOT EXISTS public.checklist_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  is_completed BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_checklist_project_id ON public.checklist_items(project_id);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================

-- Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles viewable by everyone"
  ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Projects
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public projects viewable by everyone"
  ON public.projects FOR SELECT USING (is_public = true OR auth.uid() = user_id);
CREATE POLICY "Users can insert own projects"
  ON public.projects FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own projects"
  ON public.projects FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own projects"
  ON public.projects FOR DELETE USING (auth.uid() = user_id);

-- Ship Logs
ALTER TABLE public.ship_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Ship logs viewable for public projects"
  ON public.ship_logs FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE id = ship_logs.project_id
      AND (is_public = true OR user_id = auth.uid())
    )
  );
CREATE POLICY "Users can insert own ship logs"
  ON public.ship_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own ship logs"
  ON public.ship_logs FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete own ship logs"
  ON public.ship_logs FOR DELETE USING (auth.uid() = user_id);

-- Checklist Items
ALTER TABLE public.checklist_items ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Checklist viewable for public projects"
  ON public.checklist_items FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE id = checklist_items.project_id
      AND (is_public = true OR user_id = auth.uid())
    )
  );
CREATE POLICY "Users can insert checklist items for own projects"
  ON public.checklist_items FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE id = checklist_items.project_id
      AND user_id = auth.uid()
    )
  );
CREATE POLICY "Users can update checklist items for own projects"
  ON public.checklist_items FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE id = checklist_items.project_id
      AND user_id = auth.uid()
    )
  );
CREATE POLICY "Users can delete checklist items for own projects"
  ON public.checklist_items FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.projects
      WHERE id = checklist_items.project_id
      AND user_id = auth.uid()
    )
  );

-- ============================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, username, display_name, avatar_url)
  VALUES (
    new.id,
    COALESCE(
      new.raw_user_meta_data->>'user_name',
      'user_' || substr(new.id::text, 1, 8)
    ),
    COALESCE(
      new.raw_user_meta_data->>'full_name',
      new.raw_user_meta_data->>'name',
      ''
    ),
    COALESCE(new.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Drop trigger if exists (safe re-run)
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================
-- DEFAULT CHECKLIST HELPER
-- ============================================
CREATE OR REPLACE FUNCTION public.create_default_checklist(p_project_id UUID)
RETURNS void AS $$
BEGIN
  INSERT INTO public.checklist_items (project_id, label, sort_order, is_default) VALUES
    (p_project_id, 'Landing page live', 1, true),
    (p_project_id, 'Auth / user accounts working', 2, true),
    (p_project_id, 'Core feature functional', 3, true),
    (p_project_id, 'Payments integrated', 4, true),
    (p_project_id, 'Analytics installed', 5, true),
    (p_project_id, 'Privacy policy & terms', 6, true),
    (p_project_id, 'Social meta tags / OG image', 7, true),
    (p_project_id, 'Product Hunt listing', 8, true),
    (p_project_id, 'Launch tweet drafted', 9, true),
    (p_project_id, 'Shared in 3+ communities', 10, true);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- ============================================
-- UPDATED_AT TRIGGER
-- ============================================
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER checklist_items_updated_at
  BEFORE UPDATE ON public.checklist_items
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
