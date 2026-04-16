function FoundationSoilPreview({
  footingType,
  width,
  length,
  depth,
  soilLayers = [],
}) {
  const numericDepth = Number(depth) || 0;

  const validLayers = soilLayers
    .map((layer, index) => ({
      ...layer,
      layer_number: index + 1,
      start_depth: Number(layer.start_depth),
      end_depth: Number(layer.end_depth),
    }))
    .filter(
      (l) =>
        !isNaN(l.start_depth) &&
        !isNaN(l.end_depth) &&
        l.end_depth > l.start_depth
    );

  const maxDepth =
    validLayers.length > 0
      ? Math.max(...validLayers.map((l) => l.end_depth), numericDepth + 2)
      : numericDepth + 5;

  const height = 400;
  const top = 40;
  const bottom = height - 20;

  const scaleY = (d) => top + (d / maxDepth) * (bottom - top);

  const getLayerColor = (condition) => {
    if (condition === "saturated") return "#dbeafe"; // blue
    return "#fef3c7"; // dry (sand)
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <h2 style={{ marginBottom: "12px" }}>Foundation & Soil Profile</h2>

      <svg width="100%" height={height} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px" }}>
        
        {/* Ground Line */}
        <line x1="0" y1={top} x2="100%" y2={top} stroke="#333" />
        <text x="10" y={top - 6} fontSize="12">Ground Level</text>

        {/* Depth Axis */}
        {[...Array(Math.floor(maxDepth) + 1)].map((_, i) => (
          <g key={i}>
            <line x1="50" y1={scaleY(i)} x2="60" y2={scaleY(i)} stroke="#333" />
            <text x="10" y={scaleY(i) + 4} fontSize="11">
              {i}m
            </text>
          </g>
        ))}

        {/* Soil Layers */}
        {validLayers.map((layer, i) => {
          const y = scaleY(layer.start_depth);
          const h = scaleY(layer.end_depth) - y;

          return (
            <g key={i}>
              <rect
                x="80"
                y={y}
                width="70%"
                height={h}
                fill={getLayerColor(layer.soil_condition)}
                stroke="#ccc"
              />
              <text x="90" y={y + 16} fontSize="12">
                Layer {layer.layer_number}
              </text>
              <text x="90" y={y + 32} fontSize="11">
                {layer.soil_condition}
              </text>
            </g>
          );
        })}

        {/* Footing */}
        {numericDepth > 0 && (
          <g>
            <rect
              x="40%"
              y={scaleY(numericDepth)}
              width="120"
              height="20"
              fill="#9ca3af"
            />
            <text
              x="40%"
              y={scaleY(numericDepth) - 5}
              fontSize="12"
            >
              Footing
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}

export default FoundationSoilPreview;