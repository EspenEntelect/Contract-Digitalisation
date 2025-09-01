using System.ComponentModel.DataAnnotations;

namespace contractdigitalisation_api.Models
{
    public class AssociationType
    {
        [Key]
        public int AssociationTypeID{ get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
    }
}