// src/App.jsx
import { useState } from "react";
import FragmentLayout from "./components/FragmentLayout.jsx";
import CombinedFragment from "./components/CombinedFragment.jsx";
import Card from "./components/Card.jsx";
import Section from "./components/Section.jsx";
import ProductList from "./components/ProductList.jsx";

function App() {
  const [users, setUsers] = useState([
    { name: "Иван", age: 25 },
    { name: "Мария", age: 30 },
    { name: "Алексей", age: 22 },
  ]);

  // Состояние, какой раздел показывать: "all", "lab21", "lab22"
  const [view, setView] = useState("all");

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        React Lab 2.1 & 2.2
      </h1>

      {/* Кнопки переключения */}
      <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "30px" }}>
        <button onClick={() => setView("lab21")}>Показать Lab 2.1</button>
        <button onClick={() => setView("lab22")}>Показать Lab 2.2</button>
        <button onClick={() => setView("all")}>Показать Всё</button>
      </div>

      {/* Сетка */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "20px",
        }}
      >
        {/* Lab 2.1 */}
        {(view === "lab21" || view === "all") && (
          <>
            <Section title="Fragment Layout">
              <FragmentLayout />
            </Section>

            <Section title="Combined Fragment">
              <CombinedFragment />
            </Section>
          </>
        )}

        {/* Lab 2.2 */}
        {(view === "lab22" || view === "all") && (
          <>
            <Section title="Feature Cards">
              <Card title="Card One">
                <p>This is the first card content.</p>
              </Card>

              <Card title="Card Two" className="highlight">
                <p>This is the second card content.</p>
              </Card>
            </Section>

            <Section title="Our Products">
              <ProductList />
            </Section>

            <Section title="User List (Demo)">
              {users.map((user, index) => (
                <Card key={index} title={user.name}>
                  <p>Возраст: {user.age}</p>
                </Card>
              ))}
              <button
                onClick={() =>
                  setUsers([...users, { name: "Новый пользователь", age: 20 }])
                }
                style={{
                  marginTop: "10px",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  border: "none",
                  backgroundColor: "#007bff",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                Добавить пользователя
              </button>
            </Section>
          </>
        )}
      </div>
    </div>
  );
}

export default App;