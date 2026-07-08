function App() {
  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>⚡ EV TJ Route</h1>
      <p>Планировщик маршрутов для электромобилей в Таджикистане</p>

      <hr />

      <h2>Расчет маршрута</h2>

      <div style={{ marginBottom: "15px" }}>
        <label>Автомобиль</label>
        <br />
        <select style={{ width: "100%", padding: "10px" }}>
          <option>GAC Aion S</option>
          <option>BYD Yuan Plus</option>
          <option>BYD Seagull</option>
          <option>Tesla Model 3</option>
        </select>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Заряд батареи (%)</label>
        <br />
        <input
          type="number"
          defaultValue={80}
          style={{ width: "100%", padding: "10px" }}
        />
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Маршрут</label>
        <br />
        <select style={{ width: "100%", padding: "10px" }}>
          <option>Душанбе → Худжанд</option>
          <option>Худжанд → Душанбе</option>
        </select>
      </div>

      <button
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        Рассчитать
      </button>
    </div>
  );
}

export default App;