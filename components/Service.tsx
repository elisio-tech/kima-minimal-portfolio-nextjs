import React from "react";

export default function Service() {
  return (
    <div>
      <div>
        <h1>Services.</h1>
        <div>
          {services.map((service) => (
            <div key={service.title}>
              <ul>
                {service.items.map((item) => (
                  <div key={item}>
                    <div />
                    <li>{item}</li>
                  </div>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
