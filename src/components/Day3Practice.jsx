

function HelloComponent() {
  // Static name
  const name = "Usman";

  return (
    <section className="practice-card">
      <h2>Day 3 Practice</h2>

      <p className="practice-description">
        Build a static “Hello, [Your Name]” component.
      </p>

      <div className="hello-box">
        <h1>Hello, {name}</h1>
      </div>
    </section>
  );
}

export default HelloComponent;