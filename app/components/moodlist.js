import MoodCard from "../moodcard";

export default function MoodList({ moods }) {
  return (
    <div style={styles.container}>
      {moods.map((item, index) => (
        <MoodCard
          key={index}
          date={item.date}
          mood={item.mood}
          description={item.description}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    flexWrap: "wrap"
  }
};