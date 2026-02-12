export default function Button({ label }) {
  return (
    <button style={styles.button}>
      {label || "Button"}
    </button>
  );
}

const styles = {
  button: {
    padding: "6px 12px"
  }
};
