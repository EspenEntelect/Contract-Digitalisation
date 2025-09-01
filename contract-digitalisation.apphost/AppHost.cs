using Projects;

var builder = DistributedApplication.CreateBuilder(args);
var apiService = builder.AddProject<contractdigitalisation_api>("contractdigitalisation-api");

builder.AddViteApp(name: "contractdigitalisation-frontend", workingDirectory: "../contract-digitalisation-frontend")
    .WithReference(apiService)
    .WaitFor(apiService)
    .WithNpmPackageInstallation();

builder.Build().Run();
