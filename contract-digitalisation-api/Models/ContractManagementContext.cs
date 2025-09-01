using Microsoft.EntityFrameworkCore;

namespace contractdigitalisation_api.Models
{
    public class ContractManagementContext(DbContextOptions<ContractManagementContext> options) : DbContext(options)
    {
        public DbSet<User> User { get; set; }
        public DbSet<Status> Status { get; set; }
        public DbSet<ContractSignatory> ContractSignatory { get; set; }
        public DbSet<ContractParty> ContractParty { get; set; }
        public DbSet<ContractClause> ContractClause { get; set; }
        public DbSet<Contract> Contract { get; set; }
        public DbSet<ContractType> ContractType { get; set; }
        public DbSet<CompanyType> CompanyType { get; set; }
        public DbSet<CompanyRepresentative> CompanyRepresentative { get; set; }
        public DbSet<Company> Company { get; set; }
        public DbSet<ClauseCategory> ClauseCategory { get; set; }
        public DbSet<Clause> Clause { get; set; }
        public DbSet<AssociationType> AssociationType { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            var excludedTables = new[] { "Status", "CompanyType", "AssociationType" };

            foreach (var entityType in modelBuilder.Model.GetEntityTypes())
            {
                Console.WriteLine($"Entity: {entityType.Name}");
                var clrType = entityType.ClrType;

                // Ignore shadow entity types (like join tables with no CLR type)
                if (clrType == null)
                    continue;

                var tableName = entityType.GetTableName();

                // Skip if table is in exclusion list
                if (excludedTables.Contains(tableName))
                    continue;

                modelBuilder
                    .Entity(clrType)
                    .ToTable(entityType.GetTableName(), b => b.IsTemporal());

                foreach (var property in entityType.GetProperties())
                {
                    Console.WriteLine($"\tProperty: {property.Name}, Type: {property.ClrType}");
                }
            }
        }
    }
}
