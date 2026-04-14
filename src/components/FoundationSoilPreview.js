function FoundationSoilPreview(
    {
        footingType,
        width,
        length,
        depth,
        soilLayers =[],
    }
) {

    const numericWidht = Number(width) || 0;
    const numericLength = Number(length) || 0;
    const numericDepth = Number(depth) || 0;

    const validLayers = soilLayers.
        map((layer, index) => ({
            ...layer,
            layer_number: layer.layer_number ?? index + 1,
            start_depth: Number(layer.start_depth),
            end_depth: Number(layer.end_depth),
        }))
        .filter(
            (layer) =>
                !Number.isNaN(layer.start_depth) &&
                !Number.isNaN(layer.end_depth) &&
                layer.end_depth > layer.start_depth
        )
        .sort((a, b) => a.start_depth - b.start_depth);
    
    const maxDepth =
        validLayers.length > 0
            ? Math.max(...validLayers.map((layer) => layer.end_depth), numericDepth + 2)
            : Math.max(numericDepth + 2, 5);
    
    const chartTop = 40;
    const chartBottom = 360;
    const chartHeight = chartBottom - chartTop;

    const depthToy = (value) => {
        return chartTop + (value / maxDepth) * chartHeight;
    };

    const getFootingShape = () => {
        const footingTop = depthToy(numericdepth || 0);
        const footingHeight = 22;

        switch (footingType) {
            case "strip":
                return (
                    <>
                        <rect x="170" y={footingTop} width="160" height={footingHeight} fill="#d9d9d9" stroke="black" />
                        <text x="250" y={footingTop - 8} textAnchor="middle" fonstSize="12">
                            Strip Footing
                        </text>
                    </>
                );
            case "square":
                return (
                    <>
                        <rect x="195" y={footingTop} width="110" height="110" fill="#d9d9d9" stroke="black" />
                        <text x="250" y={footingTop - 8} textAnchor="middle" fonstSize="12">
                            Square Footing
                        </text>
                    </>
                );
            case "rectangular":
                return (
                    <>
                        <rect x="180" y={footingTop} width="140" height="70" fill="#d9d9d9" stroke="black" />
                        <text x="250" y={footingTop - 8} textAnchor="middle" fonstSize="12">
                            Rectangular Footing
                        </text>
                    </>
                );
            case "circular":
                return (
                    <>
                        <circle cx="250" cy={footingTop + 35} r="55" fill="#d9d9d9" stroke="black" />
                        <text x="250" y={footingTop - 8} textAnchor="middle" fonstSize="12">
                            Circular Footing
                        </text>
                    </>
                );
            
            default:
                return (
                    <>
                        <text x="250" y="25" textAnchor="middle" fonstSize="13">
                            Select a footing type to preview
                        </text>
                    </>
                );

        }
    };

    return (
        <div>
            <h2> Foundation and soil Preview</h2>

            <svg width="520" height="400" viewBox="0 0 520 400">
                <line x1="40" y1={chartTop} x2="480" y2={chartTop} stroke="black" strokeWidth="2" />
                <text x="45" y={chartTop - 8} fontSize="12">
                    Ground Level
                </text>

                <line x1="80" y1={chartTop} x2="80" y2={chartBottom} stroke="black" strokeWidth="2" />
                {Array.from({ length: Math.floor(maxDepth) + 1 }, (_, i) => (
                    <g key={i}>
                        <line x1="75" y1={depthToy(i)} x2="85" y2={depthToy(i)} stroke="black" />
                        <text x="45" y={depthToy(i) + 4} fontSize="11">
                            {i} m
                        </text>
                    </g>
                ))}

                {validLayers.map((layer, index) => {
                    const y = depthToy(layer.start_depth);
                    const height = depthToy(layer.end_depth) - depthToy(layer.start_depth);

                    return (
                        <g key={index}>
                            <rect x="120" y={y} width="260" height={height} fill="none" stroke="black" />
                            <text x="130" y={y + 18} fontSize="12">
                                Layer {layer.layer_number}
                            </text>

                            <text x="130" y={y + 34} fontSize="11">
                                {layer.start_depth} m - {layer.end_depth}m
                            </text>

                            <text x="130" y={y + 50} fontSize="11">
                                {layer.soil_condition || "Unknown Soil"}
                            </text>
                            
                            <text x="130" y={y + 66} fontSize="11">
                                γ: {layer.gamma || "-"}, c: {layer.cohesion || "-"}, φ: {layer.phi || "-"}
                            </text>
                        </g>
                    );
                })}

                {numericDepth > 0 && (
                    <>
                        <line
                            x1="400"
                            y1={chartTop}
                            x2="400"
                            y2={depthToy(numericDepth)}
                            stroke="black"
                            strokeDasharray="4 4"
                        />
                        <text x="408" y={(chartTop + depthToy(numericDepth)) / 2} fontSize="12">
                            Df: {numericDepth} m
                        </text>
                    </>
                )}

                {getFootingShape()}

                {numericWidth > 0 && (
                    <text x="250" y="385" textAnchor="middle" fontSize="12">
                        Width: {numericWidth} m
                    </text>
                )}

                {(footingType === "rectangular" || footingType === "square") && numericLength > 0 && (
                    <text x="250" y="370" textAnchor="middle" fontSize="12">
                        Length: {numericLength} m
                    </text>
                )}

                {(footingType === "circular") && numericLength > 0 && (
                    <text x="250" y="370" textAnchor="middle" fontSize="12">
                        Diameter: {numericLength} m
                    </text>
                )}
            </svg>
        </div>
    );
}

export default FoundationSoilPreview;
       