export default function MoodCard({ date, mood, description }) {
  
  const getBackgroundColor = () => {
    switch (mood) {
      case "😄":
        return "#fef9c3"; // yellow
      case "😴":
        return "#e5e7eb"; // gray
      case "😎":
        return "#bfdbfe"; // blue
      default:
        return "#ffffff";
    }
  };

  return (
    <div style={{ ...styles.card, backgroundColor: getBackgroundColor() }}>
      <h2 style={styles.emoji}>{mood}</h2>
      <p><strong>Date:</strong> {date}</p>
      <p>{description}</p>
    </div>
  );
}

const styles = {
  card: {
    padding: "20px",
    borderRadius: "10px",
    margin: "10px",
    width: "250px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    textAlign: "center"
  },
  emoji: {
    fontSize: "40px",
    marginBottom: "10px"
  }
};