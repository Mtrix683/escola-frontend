namespace EscolaApi.Models
{
    public class Serie
    {
        public int Id { get; set; }

        public string Nome { get; set; }

        public int SegmentoId { get; set; }

        public Segmento Segmento { get; set; }

        public ICollection<Turma> Turmas { get; set; }
    }
}