// every time this function records both max-connections and averageProcessTime

function analyzePools(data) {
  const stats = {};

  // Group times by poolSize
  for (const { poolSize, queryProcessTime } of data) {
    if (!stats[poolSize]) {
      stats[poolSize] = { total: 0, count: 0 };
    }
    stats[poolSize].total += queryProcessTime;
    stats[poolSize].count += 1;
  }

  // Compute averages
  const averages = Object.entries(stats).map(([poolSize, v]) => ({
    poolSize: Number(poolSize),
    avgQueryProcessTime: v.total / v.count
  }));

  // Sort by pool size (optional, for readability)
  averages.sort((a, b) => a.poolSize - b.poolSize);

  // Find sweet spot (minimum average time)
  const sweetSpot = averages.reduce((best, curr) =>
    curr.avgQueryProcessTime < best.avgQueryProcessTime ? curr : best
  );

  return { averages, sweetSpot };
}

module.exports = analyzePools
