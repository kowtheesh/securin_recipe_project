import React, { useState, useEffect } from 'react';
import api from '../api';
import Rating from 'react-rating-stars-component';
import { Drawer, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button, TextField, Select, MenuItem } from '@mui/material';

export default function RecipeTable(){
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState({ title:'', cuisine:'', rating:'' });

  useEffect(() => {
    fetchPage();
  }, [page, limit]);

  async function fetchPage(){
    try {
      const res = await api.get(`/api/recipes?page=${page}&limit=${limit}`);
      setRecipes(res.data.data);
      setTotal(res.data.total);
    } catch (err){
      console.error(err);
      setRecipes([]);
    }
  }

  async function onSearch(){
    const params = {};
    if (filters.title) params.title = filters.title;
    if (filters.cuisine) params.cuisine = filters.cuisine;
    if (filters.rating) params.rating = filters.rating;
    const qs = new URLSearchParams(params).toString();
    try {
      const res = await api.get(`/api/recipes/search?${qs}`);
      setRecipes(res.data.data);
      setTotal(res.data.data.length);
    } catch (err){
      console.error(err);
    }
  }

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <TextField label="Title" value={filters.title} onChange={e=>setFilters({...filters, title:e.target.value})} />
        <TextField label="Cuisine" value={filters.cuisine} onChange={e=>setFilters({...filters, cuisine:e.target.value})} />
        <Select value={filters.rating} onChange={e=>setFilters({...filters, rating:e.target.value})} displayEmpty>
          <MenuItem value="">Rating filter</MenuItem>
          <MenuItem value=">=4">>=4</MenuItem>
          <MenuItem value=">=4.5">>=4.5</MenuItem>
<MenuItem value="<=3">{"<=3"}</MenuItem>
        </Select>
        <Button variant="contained" onClick={onSearch}>Search</Button>
        <Button variant="outlined" onClick={()=>{ setFilters({title:'',cuisine:'',rating:''}); fetchPage(); }}>Reset</Button>
      </div>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Cuisine</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Total Time</TableCell>
              <TableCell>Serves</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {recipes.map(r => (
              <TableRow key={r.id} hover onClick={()=>setSelected(r)} style={{cursor:'pointer'}}>
                <TableCell>{r.title?.length > 50 ? r.title.slice(0,50)+'...' : r.title}</TableCell>
                <TableCell>{r.cuisine}</TableCell>
                <TableCell><Rating value={r.rating || 0} edit={false} size={20} /></TableCell>
                <TableCell>{r.total_time ?? '-'}</TableCell>
                <TableCell>{r.serves ?? '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <div className="mt-2 flex items-center gap-2">
        <Button variant="contained" onClick={()=>setPage(p=>Math.max(1,p-1))}>Prev</Button>
        <div>Page {page}</div>
        <Button variant="contained" onClick={()=>setPage(p=>p+1)}>Next</Button>
        <div className="ml-4">Per page:
          <Select value={limit} onChange={e=>setLimit(Number(e.target.value))}>
            <MenuItem value={15}>15</MenuItem>
            <MenuItem value={25}>25</MenuItem>
            <MenuItem value={50}>50</MenuItem>
          </Select>
        </div>
      </div>

      <Drawer anchor="right" open={!!selected} onClose={()=>setSelected(null)}>
        <div style={{width:420, padding:16}}>
          {selected && <>
            <h2>{selected.title}</h2>
            <div className="text-sm italic mb-2">{selected.cuisine}</div>
            <div><strong>Total Time:</strong> {selected.total_time ?? '-'}</div>
            <div><strong>Serves:</strong> {selected.serves ?? '-'}</div>
            <div style={{marginTop:12}}><strong>Description</strong><p>{selected.description}</p></div>
            <div style={{marginTop:12}}>
              <strong>Nutrients</strong>
              <table style={{width:'100%', borderCollapse:'collapse'}} className="mt-2">
                <thead><tr><th>Key</th><th>Value</th></tr></thead>
                <tbody>
                  {selected.nutrients ? Object.entries(selected.nutrients).map(([k,v])=>(
                    <tr key={k}><td style={{border:'1px solid #eee',padding:6}}>{k}</td><td style={{border:'1px solid #eee',padding:6}}>{v}</td></tr>
                  )) : <tr><td colSpan={2}>No nutrient data</td></tr>}
                </tbody>
              </table>
            </div>
          </>}
        </div>
      </Drawer>

      {recipes.length === 0 && <div className="mt-4">No results found</div>}
    </div>
  );
}
