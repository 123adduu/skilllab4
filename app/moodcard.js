export default function MoodCard({ date, mood, description }) {
  
  const getBackgroundColor = () => {
    switch (mood) {
      case "😄":
        return "#1e1e1a"; 
      case "😴":
        return "#0a0b0d"; 
      case "😎":
        return "#0f1011"; 
      default:
        return "#181717";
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
    boxShadow: "0 4px 6px rgba(247, 251, 247, 0)",
    textAlign: "center"
  },
  emoji: {
    fontSize: "40px",
    marginBottom: "10px"
  }
};