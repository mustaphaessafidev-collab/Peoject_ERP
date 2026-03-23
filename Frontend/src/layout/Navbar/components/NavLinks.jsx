import { NavLink } from "react-router-dom";

export default function NavLinks({
  links,
  containerClassName = "",
  itemClassName = "",
  activeClassName = "",
  onLinkClick,
}) {
  return (
    <div className={containerClassName}>
      {links.map((link) =>
        link.to ? (
          <NavLink
            key={link.label}
            to={link.to}
            end
            onClick={() => onLinkClick?.()}
            className={({ isActive }) =>
              isActive ? `${itemClassName} ${activeClassName}` : itemClassName
            }
          >
            {link.label}
          </NavLink>
        ) : (
          <button
            key={link.label}
            type="button"
            className={itemClassName}
            aria-label={`${link.label} (coming soon)`}
          >
            {link.label}
          </button>
        ),
      )}
    </div>
  );
}

