export default function Card({ name, price }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
      }}
    >
      <h2>{name}</h2>
      <p>Narxi: {price}</p>
    </div>
  );
}