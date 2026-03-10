using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using EscolaApi.Data;
using EscolaApi.Models;

namespace EscolaApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MatriculasController : ControllerBase
    {
        private readonly AppDbContext _context;

        public MatriculasController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Segmento>>> GetSegmentos()
        {
            return await _context.Segmentos.ToListAsync();
        }

        [HttpPost]
        public async Task<ActionResult<Segmento>> PostSegmento(Segmento segmento)
        {
            _context.Segmentos.Add(segmento);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetSegmentos), new { id = segmento.Id }, segmento);
        }
    }
}