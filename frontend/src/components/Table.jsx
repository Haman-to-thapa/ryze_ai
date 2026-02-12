export default function Table() {
  return (
    <table style={styles.table}>
      <tbody>
        <tr>
          <td>Row 1</td>
        </tr>
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    border: "1px solid #ccc",
    width: "100%"
  }
};
