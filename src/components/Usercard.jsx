import "../styles/usercard.css";

export default function UserCard({ name, email, company, website }) {
  return (
    <div className="user-card">
      <div className="user-card__avatar">
        {/* First letter of name as avatar */}
        {name ? name.charAt(0).toUpperCase() : "?"}
      </div>
      <div className="user-card__info">
        <h2 className="user-card__name">{name}</h2>
        <p className="user-card__email">{email}</p>
        {/* company is a nested object — use company.name, not company */}
        <p className="user-card__company">{company?.name}</p>
        <a
          className="user-card__website"
          href={`https://${website}`}
          target="_blank"
          rel="noreferrer"
        >
          {website}
        </a>
      </div>
    </div>
  );
}