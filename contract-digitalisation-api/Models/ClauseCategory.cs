using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class ClauseCategory
    {
        [Key]
        public int ClauseCategoryID { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public int Order { get; set; }
        public List<Clause> Clauses { get; set; }
    }
}
