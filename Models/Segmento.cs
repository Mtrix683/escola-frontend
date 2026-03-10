namespace EscolaApi.Models
{
    public class Segmento
    {
        public int Id { get; set; }

        public string Nome { get; set; }

        public ICollection<Serie> Series { get; set; }
    }
}