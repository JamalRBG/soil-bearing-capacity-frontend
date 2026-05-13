function FoundationSoilPreview({
  footingType,
  width,
  length,
  depth,
  diameter,
  soilLayers = [],
}) {
  const numericWidth = Number(width) || 0;
  const numericLength = Number(length) || 0;
  const numericDepth = Number(depth) || 0;
  const numericDiameter = Number(diameter) || 0;

  const validLayers = soilLayers
    .map((layer, index) => ({
      ...layer,
      layer_number: index + 1,
      start_depth: Number(layer.start_depth),
      end_depth: Number(layer.end_depth),
    }))
    .filter(
      (layer) =>
        !isNaN(layer.start_depth) &&
        !isNaN(layer.end_depth) &&
        layer.end_depth > layer.start_depth
    );

  const maxDepth =
    validLayers.length > 0
      ? Math.max(...validLayers.map((layer) => layer.end_depth), numericDepth + 2)
      : numericDepth + 5;

  const height = 400;
  const top = 40;
  const bottom = height - 20;

  const scaleY = (value) => top + (value / maxDepth) * (bottom - top);

  const getLayerColor = (unitWeightType) => {
  if (unitWeightType === "saturated") return "#dbeafe";
  if (unitWeightType === "bulk") return "#dcfce7";
  if (unitWeightType === "dry") return "#fef3c7";

  return "#f3f4f6";
};

  const getFootingLabel = () => {
    if (footingType === "strip") {
      return `Strip Footing (B=${numericWidth || "-"}m)`;
    }

    if (footingType === "square") {
      return `Square Footing (B=${numericWidth || "-"}m, L=${numericLength || "-"}m)`;
    }

    if (footingType === "rectangular") {
      return `Rectangular Footing (B=${numericWidth || "-"}m, L=${numericLength || "-"}m)`;
    }

    if (footingType === "circular") {
      return `Circular Footing (D=${numericDiameter || "-"}m)`;
    }

    if (footingType === "mat") {
      return `Mat Foundation (B=${numericWidth || "-"}m, L=${numericLength || "-"}m)`;
    }

    return "Footing";
  };

  const renderFootingShape = () => {
    if (numericDepth <= 0 || !footingType) return null;

    const footingY = scaleY(numericDepth);

    if (footingType === "strip") {
      return (
        <g>
          <rect
            x="35%"
            y={footingY}
            width="180"
            height="20"
            fill="#9ca3af"
            rx="4"
          />
          <text x="35%" y={footingY - 6} fontSize="12">
            {getFootingLabel()}
          </text>
        </g>
      );
    }

    if (footingType === "square") {
      return (
        <g>
          <rect
            x="42%"
            y={footingY}
            width="70"
            height="40"
            fill="#9ca3af"
            rx="4"
          />
          <text x="32%" y={footingY - 6} fontSize="12">
            {getFootingLabel()}
          </text>
        </g>
      );
    }

    if (footingType === "rectangular") {
      return (
        <g>
          <rect
            x="38%"
            y={footingY}
            width="120"
            height="28"
            fill="#9ca3af"
            rx="4"
          />
          <text x="28%" y={footingY - 6} fontSize="12">
            {getFootingLabel()}
          </text>
        </g>
      );
    }

    if (footingType === "circular") {
      return (
        <g>
          <circle
            cx="50%"
            cy={footingY + 18}
            r="22"
            fill="#9ca3af"
          />
          <text x="34%" y={footingY - 10} fontSize="12">
            {getFootingLabel()}
          </text>
        </g>
      );
    }

    if (footingType === "mat") {
      return (
        <g>
          <rect
            x="30%"
            y={footingY}
            width="220"
            height="18"
            fill="#9ca3af"
            rx="4"
          />
          <text x="30%" y={footingY - 6} fontSize="12">
            {getFootingLabel()}
          </text>
        </g>
      );
    }

    return null;
  };

  return (
    <div style={{ marginTop: "40px" }}>
      <h2 style={{ marginBottom: "12px" }}>Foundation & Soil Profile</h2>

      <svg
        width="100%"
        height={height}
        style={{
          background: "#fff",
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
        }}
      >
        {/* Ground Line */}
        <line x1="0" y1={top} x2="100%" y2={top} stroke="#333" />
        <text x="10" y={top - 6} fontSize="12">
          Ground Level
        </text>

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
                fill={getLayerColor(layer.unit_weight_type)}
                stroke="#ccc"
              />
              <text x="90" y={y + 16} fontSize="12">
                Layer {layer.layer_number}
              </text>
              <text x="90" y={y + 32} fontSize="11">
                {layer.unit_weight_type || "unknown"}
              </text>
            </g>
          );
        })}

        {/* Footing */}
        {renderFootingShape()}
      </svg>
    </div>
  );
}

export default FoundationSoilPreview;