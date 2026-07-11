import React from "react";
import { metrics } from "../data/information";

function Metrics() {
  return (
    <section className="metrics">
      <div className="container">
        <div className="metrics__grid">
          {metrics.map((m, i) => (
            <div className="metric reveal" key={i} style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="metric__value">{m.value}</div>
              <div className="metric__label">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Metrics;
