import { Link } from "@tanstack/react-router";
import { Clock, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { courseImage } from "@/lib/course-images";

export type CourseCardData = {
  slug: string;
  title: string;
  category: string;
  level: string;
  duration_weeks: number;
  short_description: string;
  image_url: string | null;
  seats: number;
  rating: number | string;
};

export function CourseCard({ course }: { course: CourseCardData }) {
  return (
    <Link
      to="/courses/$slug"
      params={{ slug: course.slug }}
      className="hover-lift group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-muted">
        <img
          src={courseImage(course.image_url)}
          alt=""
          loading="lazy"
          width={768}
          height={512}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge className="absolute start-3 top-3 bg-background/90 text-foreground shadow-soft hover:bg-background/90">
          {course.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span className="rounded-full bg-secondary px-2 py-0.5 text-secondary-foreground">
            {course.level}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> {course.duration_weeks} weeks
          </span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-foreground group-hover:text-primary">
          {course.title}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm text-muted-foreground">
          {course.short_description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4 text-sm">
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <Star className="h-4 w-4 fill-warning text-warning" />
            {Number(course.rating).toFixed(1)}
          </span>
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <Users className="h-4 w-4" /> {course.seats} seats
          </span>
          <span className="font-semibold text-primary">Free</span>
        </div>
      </div>
    </Link>
  );
}