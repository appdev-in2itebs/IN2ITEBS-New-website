import { Arrow } from "@/components/services-v1/parts";
import { posted, type Role } from "./types";

/** One open role as an editorial row: title and department, where and how senior, when it was published. */
export function RoleRow({ role }: { role: Role }) {
  return (
    <a
      href={role.href}
      className="cr-role"
      target={role.external ? "_blank" : undefined}
      rel={role.external ? "noopener noreferrer" : undefined}
    >
      <span className="cr-role__main">
        <span className="cr-role__title">{role.title}</span>
        {role.department ? <span className="cr-role__dept">{role.department}</span> : null}
      </span>
      <span className="cr-role__facts">
        {[role.location, role.experience, role.type].filter(Boolean).map((fact) => (
          <span key={fact}>{fact}</span>
        ))}
      </span>
      <span className="cr-role__when">{posted(role.days)}</span>
      <Arrow />
      {role.external ? <span className="sr-only"> (opens our careers portal in a new tab)</span> : null}
    </a>
  );
}
