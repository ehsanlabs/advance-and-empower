import { queryOptions } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

function unwrap<T>({ data, error }: { data: T | null; error: { message: string } | null }): T {
  if (error) throw new Error(error.message);
  return (data ?? []) as T;
}

export const coursesQuery = () =>
  queryOptions({
    queryKey: ["courses"],
    queryFn: async () =>
      unwrap(
        await supabase
          .from("courses")
          .select("*, instructors(name, slug)")
          .eq("is_published", true)
          .order("is_featured", { ascending: false })
          .order("title"),
      ),
  });

export const courseQuery = (slug: string) =>
  queryOptions({
    queryKey: ["course", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("courses")
        .select("*, instructors(*), lessons(*)")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data;
    },
  });

export const instructorsQuery = () =>
  queryOptions({
    queryKey: ["instructors"],
    queryFn: async () => unwrap(await supabase.from("instructors").select("*").order("name")),
  });

export const testimonialsQuery = () =>
  queryOptions({
    queryKey: ["testimonials"],
    queryFn: async () =>
      unwrap(await supabase.from("testimonials").select("*").eq("is_published", true)),
  });

export const successStoriesQuery = () =>
  queryOptions({
    queryKey: ["success_stories"],
    queryFn: async () =>
      unwrap(await supabase.from("success_stories").select("*").eq("is_published", true)),
  });

export const blogQuery = () =>
  queryOptions({
    queryKey: ["blog_posts"],
    queryFn: async () =>
      unwrap(
        await supabase
          .from("blog_posts")
          .select("*")
          .eq("is_published", true)
          .order("published_at", { ascending: false }),
      ),
  });

export const blogPostQuery = (slug: string) =>
  queryOptions({
    queryKey: ["blog_post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw new Error(error.message);
      return data;
    },
  });

export const jobsQuery = () =>
  queryOptions({
    queryKey: ["jobs"],
    queryFn: async () =>
      unwrap(
        await supabase
          .from("jobs")
          .select("*")
          .eq("is_open", true)
          .order("posted_at", { ascending: false }),
      ),
  });

export const resourcesQuery = () =>
  queryOptions({
    queryKey: ["resources"],
    queryFn: async () => unwrap(await supabase.from("resources").select("*").order("category")),
  });

export const galleryQuery = () =>
  queryOptions({
    queryKey: ["gallery"],
    queryFn: async () =>
      unwrap(
        await supabase.from("gallery_items").select("*").order("event_date", { ascending: false }),
      ),
  });

export const announcementsQuery = () =>
  queryOptions({
    queryKey: ["announcements"],
    queryFn: async () =>
      unwrap(
        await supabase
          .from("announcements")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(5),
      ),
  });

export const myEnrollmentsQuery = (userId: string | undefined) =>
  queryOptions({
    queryKey: ["enrollments", userId],
    enabled: Boolean(userId),
    queryFn: async () =>
      unwrap(
        await supabase
          .from("enrollments")
          .select("*, courses(title, slug, category, image_url, duration_weeks)")
          .order("enrolled_at", { ascending: false }),
      ),
  });

export const myCertificatesQuery = (userId: string | undefined) =>
  queryOptions({
    queryKey: ["certificates", userId],
    enabled: Boolean(userId),
    queryFn: async () =>
      unwrap(
        await supabase
          .from("certificates")
          .select("*")
          .order("issued_at", { ascending: false }),
      ),
  });