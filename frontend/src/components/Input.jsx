export default function Input({ placeholder }) {
  return (
    <input
      placeholder={placeholder || "Input"}
      style={styles.input}
    />
  );
}

const styles = {
  input: {
    padding: "6px",
    marginBottom: "10px"
  }
};
