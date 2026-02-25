export default function Header() {
  return (
    <header style={styles.header}>
      <h1>Emoji Mood Tracker</h1>
    </header>
  );
}

const styles = {
  header: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#4f46e5",
    color: "white"
  }
};