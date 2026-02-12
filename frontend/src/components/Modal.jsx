export default function Modal({ title }) {
  return (
    <div style={styles.modal}>
      <h4>{title || "Modal"}</h4>
      <p>Modal Content</p>
    </div>
  );
}

const styles = {
  modal: {
    border: "2px solid black",
    padding: "10px",
    marginTop: "10px",
    background: "#eee"
  }
};
