export default function Card({ title }) {
  return (
    <div style={styles.card}>
      {title && <h4>{title}</h4>}
      <p>Card Content</p>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "10px"
  }
};
