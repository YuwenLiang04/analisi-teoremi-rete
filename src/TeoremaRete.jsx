import React, { useEffect, useState } from "react";
import { ForceGraph2D } from "react-force-graph";

function TeoremaRete() {
  const [data, setData] = useState({ nodes: [], links: [] });

  useEffect(() => {
    fetch("./teoremi.json")
      .then((res) => res.json())
      .then((teoremi) => {
        const nodes = teoremi.map((t) => ({
          id: t.nome,
          group: categoriaToGroup(t.categoria),
        }));

        const links = teoremi.flatMap((t) =>
          t.dipendenze.map((dep) => ({
            source: dep,
            target: t.nome,
          }))
        );

        setData({ nodes, links });
      });
  }, []);

  function categoriaToGroup(cat) {
    switch (cat) {
      case "Fondamentali":
        return 1;
      case "Continuità":
        return 2;
      case "Derivate":
        return 3;
      case "Integrali":
        return 4;
      default:
        return 5;
    }
  }

  return (
    <div style={{ height: "80vh" }}>
      <ForceGraph2D
        graphData={data}
        nodeAutoColorBy="group"
        nodeLabel="id"
        linkDirectionalParticles={2}
      />
    </div>
  );
}

export default TeoremaRete;

