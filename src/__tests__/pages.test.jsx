//Pruebas de las vistas Home y Categories. 
// Se simula la API con vi.mock para controlar las respuestas y probar distintos escenarios como carga inicial, errores y reintentos.
import {beforeEach,describe,expect,it,vi} from 'vitest';
import {render,screen,waitFor} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {MemoryRouter} from 'react-router-dom';
import Home from '../pages/Home.jsx';
import Categories from '../pages/Categories.jsx';
import {buscar,Categorias} from '../api.js';
vi.mock('../api.js',()=>({buscar:vi.fn(),Categorias:vi.fn()}));
const meal={idMeal:'1',strMeal:'Arroz con pollo',strMealThumb:'meal.jpg'};
const category={idCategory:'1',strCategory:'Beef',strCategoryThumb:'beef.jpg'};
beforeEach(()=>vi.clearAllMocks());
describe('carga inicial de vistas',()=>{
 it('Home carga chicken automáticamente',async()=>{buscar.mockResolvedValue([meal]);render(<MemoryRouter><Home/></MemoryRouter>);expect(await screen.findByText('Arroz con pollo')).toBeInTheDocument();expect(buscar).toHaveBeenCalledWith('chicken',expect.any(AbortSignal));});
 it('Home informa cuando no hay resultados',async()=>{buscar.mockResolvedValue([]);render(<MemoryRouter><Home/></MemoryRouter>);expect(await screen.findByRole('status')).toHaveTextContent(/no encontramos recetas/i);});
 it('Home permite reintentar después de un error',async()=>{const user=userEvent.setup();buscar.mockRejectedValueOnce(new Error('Sin conexión')).mockResolvedValueOnce([meal]);render(<MemoryRouter><Home/></MemoryRouter>);expect(await screen.findByRole('alert')).toHaveTextContent('Sin conexión');await user.click(screen.getByRole('button',{name:/volver a intentar/i}));expect(await screen.findByText('Arroz con pollo')).toBeInTheDocument();expect(buscar).toHaveBeenCalledTimes(2);});
 it('Home envía la búsqueda del usuario',async()=>{const user=userEvent.setup();buscar.mockResolvedValue([meal]);render(<MemoryRouter><Home/></MemoryRouter>);await screen.findByText('Arroz con pollo');await user.type(screen.getByRole('textbox'),'pasta');await user.click(screen.getByRole('button',{name:/buscar recetas/i}));await waitFor(()=>expect(buscar).toHaveBeenLastCalledWith('pasta',expect.any(AbortSignal)));});
 it('Categories carga categorías al entrar',async()=>{Categorias.mockResolvedValue([category]);render(<MemoryRouter><Categories/></MemoryRouter>);expect(await screen.findByRole('link',{name:/beef/i})).toBeInTheDocument();expect(Categorias).toHaveBeenCalledWith(expect.any(AbortSignal));});
 it('Categories informa si la lista está vacía',async()=>{Categorias.mockResolvedValue([]);render(<MemoryRouter><Categories/></MemoryRouter>);expect(await screen.findByRole('status')).toHaveTextContent(/no hay categorías/i);});
 it('Categories permite reintentar',async()=>{const user=userEvent.setup();Categorias.mockRejectedValueOnce(new Error('Servicio no disponible')).mockResolvedValueOnce([category]);render(<MemoryRouter><Categories/></MemoryRouter>);expect(await screen.findByRole('alert')).toHaveTextContent('Servicio no disponible');await user.click(screen.getByRole('button',{name:/volver a intentar/i}));expect(await screen.findByRole('link',{name:/beef/i})).toBeInTheDocument();expect(Categorias).toHaveBeenCalledTimes(2);});
});
