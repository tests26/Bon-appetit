//Pruebas de la API TheMealDB. 
//Se simula la función fetch con vi.stubGlobal para controlar las respuestas y probar distintos escenarios como carga inicial, errores y reintentos.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Categorias, getMealById, PorCategoria, buscar } from '../api.js';
const response = (payload, extra={}) => ({ok:true,status:200,json:vi.fn().mockResolvedValue(payload),...extra});
afterEach(()=>vi.unstubAllGlobals());
describe('API TheMealDB',()=>{
 it('consulta recetas iniciales',async()=>{const meals=[{idMeal:'1'}];const f=vi.fn().mockResolvedValue(response({meals}));vi.stubGlobal('fetch',f);await expect(buscar('chicken')).resolves.toEqual(meals);expect(f.mock.calls[0][0]).toContain('search.php?s=chicken');});
 it('codifica términos y categorías',async()=>{const f=vi.fn().mockResolvedValue(response({meals:[]}));vi.stubGlobal('fetch',f);await buscar('fish & chips');await PorCategoria('Seafood & Fish');expect(f.mock.calls[0][0]).toContain('fish%20%26%20chips');expect(f.mock.calls[1][0]).toContain('Seafood%20%26%20Fish');});
 it('obtiene la colección categories',async()=>{const categories=[{strCategory:'Beef'}];vi.stubGlobal('fetch',vi.fn().mockResolvedValue(response({categories})));await expect(Categorias()).resolves.toEqual(categories);});
 it('consulta detalle por ID',async()=>{const f=vi.fn().mockResolvedValue(response({meals:[{idMeal:'52772'}]}));vi.stubGlobal('fetch',f);await getMealById('52772');expect(f.mock.calls[0][0]).toContain('lookup.php?i=52772');});
 it('convierte meals null en arreglo vacío',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue(response({meals:null})));await expect(buscar('inexistente')).resolves.toEqual([]);});
 it('maneja errores HTTP',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue(response({}, {ok:false,status:503})));await expect(Categorias()).rejects.toThrow('Error 503');});
 it('maneja JSON inválido',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValue({ok:true,status:200,json:vi.fn().mockRejectedValue(new Error())}));await expect(Categorias()).rejects.toThrow('no es JSON válido');});
 it('rechaza colección ausente o con tipo incorrecto',async()=>{vi.stubGlobal('fetch',vi.fn().mockResolvedValueOnce(response({meals:[]})).mockResolvedValueOnce(response({categories:{}})));await expect(Categorias()).rejects.toThrow('no contiene la colección');await expect(Categorias()).rejects.toThrow('formato inesperado');});
 it('pasa AbortSignal a fetch',async()=>{const c=new AbortController();const f=vi.fn().mockResolvedValue(response({categories:[]}));vi.stubGlobal('fetch',f);await Categorias(c.signal);expect(f.mock.calls[0][1].signal).toBe(c.signal);});
});
