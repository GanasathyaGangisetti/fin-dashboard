export default function Insights({ transactions }) {
  const map = {};
  transactions.forEach((t) => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });

  const highest = Object.entries(map).sort((a, b) => b[1] - a[1])[0];

  return (
    <div>
      <h2>Insights</h2>
      <p>Highest Spending: {highest?.[0]}</p>
    </div>
  );
}