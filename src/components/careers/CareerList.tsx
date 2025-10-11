import React, { useState } from "react";
import {
    Container,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    CircularProgress,
    TablePagination,
    Box,
    Icon,
    IconButton
} from '@mui/material';

import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Swal from 'sweetalert2';


const CareerList = () => {
    const [careers, setCareers] = useState<Career[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [page, setPage] = useState<number>(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const paginatedCareers = careers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Container sx={{ mt: 10 }}>
                <Typography variant="h4" gutterBottom>Carreras Técnicas</Typography>
                <Button variant="contained" startIcon={<AddIcon />} sx={{mb: 2}}>
                    Agregar Carrera
                </Button>
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>                    
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>NOMBRE</TableCell>
                                <TableCell align="right">ACCIONES</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {paginatedCareers.map((career) => (
                                <TableRow key={career.carreraId}>
                                    <TableCell>{career.carreraId}</TableCell>
                                    <TableCell>{career.nombre}</TableCell>
                                    <TableCell align="right">
                                        <IconButton color="primary">
                                            <EditIcon />
                                        </IconButton>
                                    </TableCell>
                                    <TableCell align="right">
                                        <IconButton color="error">
                                            <DeleteIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                            {paginatedCareers.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={3} align="center">
                                        No hay carreras disponibles.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
        </Container>
    );
}

interface Career {
    carreraId: number;
    nombre: string;
}


export default CareerList;