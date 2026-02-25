export default function Section({ children }) {
  return (
    <section style={styles.section}>
      {children}
    </section>
  );
}

const styles = {
  section: {
    padding: "20px"
  }
};