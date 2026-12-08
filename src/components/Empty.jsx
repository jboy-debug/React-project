export default function Empty({ title, text, children }) {
  return <div className="empty"><h3>{title}</h3><p>{text}</p>{children}</div>;
}
