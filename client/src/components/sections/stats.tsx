export function StatsSection() {
  const stats = [
    { number: "200+", label: "Clients Served", testId: "stat-clients" },
    { number: "$2.4M", label: "Revenue Generated", testId: "stat-revenue" },
    { number: "98%", label: "Client Retention", testId: "stat-retention" }
  ];

  return (
    <div className="grid grid-cols-3 gap-4 lg:gap-6">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <div className="text-2xl lg:text-3xl font-bold text-primary" data-testid={`${stat.testId}-number`}>
            {stat.number}
          </div>
          <div className="text-sm text-muted-foreground" data-testid={`${stat.testId}-label`}>
            {stat.label}
          </div>
        </div>
      ))}
    </div>
  );
}
