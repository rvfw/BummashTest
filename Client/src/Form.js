import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Grid,
  Box
} from '@mui/material';
import ResultsPage from './ResultsPage'
function App() {
  const [formData, setFormData] = useState({
    diameter: '',
    innerDiameter: '',
    height: '',
    cuttingLength: '',
    count: '',
    inspectionAllowance: '',
    thermalAllowance: ''
  });

  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      Diameter: parseFloat(formData.diameter),
      InnerDiameter: parseFloat(formData.innerDiameter),
      Height: parseFloat(formData.height),
      CuttingLength: parseFloat(formData.cuttingLength),
      Count: parseInt(formData.count),
      InspectionAllowance: parseFloat(formData.inspectionAllowance),
      ThermalAllowance: parseFloat(formData.thermalAllowance)
    };

    try {
      const response = await fetch('http://45.9.43.44:5000/api/calculate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const result = await response.json();
        setResults(result);
        setShowResults(true);
      } else {
        console.error('Ошибка сервера: '+await response.text());
        alert('Произошла ошибка при расчете');
      }
    } catch (error) {
      console.error('Ошибка:', error);
      alert('Не удалось подключиться к серверу');
    }
  };
  const handleBackToForm = () => {
    setShowResults(false);
    setResults(null);
  };
  if (showResults) {
    return <ResultsPage inputData={formData} resultData={results} onBack={handleBackToForm} />;
  }

  return (
    <Container maxWidth="lg">
      <Paper elevation={3} sx={{ padding: 3, marginTop: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Расчет параметров деталей
        </Typography>
        <Grid container spacing={7} justifyContent="center">
          <Grid item xs={12} sm={6} md={6}>
            <Box 
              component="img"
              src="/blueprints/Form1.png" 
              sx={{
                maxWidth:600,
                display: 'block', 
                margin: '0 auto 20px',
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={6}>
            <Box
              component="img"
              src="/blueprints/Form2.png" 
              sx={{ 
                maxWidth:400,
                display: 'block', 
                margin: '0 auto 20px',
              }}
            />
          </Grid>
        </Grid>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Диаметр - D"
                name="diameter"
                type="number"
                value={formData.diameter}
                onChange={handleChange}
                required
                inputProps={{ min: 0, step: "any" }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Внутренний диаметр - d"
                name="innerDiameter"
                type="number"
                value={formData.innerDiameter}
                onChange={handleChange}
                required
                inputProps={{ min: 0, step: "any" }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Высота - H"
                name="height"
                type="number"
                value={formData.height}
                onChange={handleChange}
                required
                inputProps={{ min: 0, step: "any" }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Количество деталей - x"
                name="count"
                type="number"
                value={formData.count}
                onChange={handleChange}
                required
                inputProps={{ min: 1 }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Длина реза - y"
                name="cuttingLength"
                type="number"
                value={formData.cuttingLength}
                onChange={handleChange}
                required
                inputProps={{ min: 1, step: "any" }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Напуск на пробу - Q"
                name="inspectionAllowance"
                type="number"
                value={formData.inspectionAllowance}
                onChange={handleChange}
                required
                inputProps={{ min: 0, step: "any" }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Напуск на ТО"
                name="thermalAllowance"
                type="number"
                value={formData.thermalAllowance}
                onChange={handleChange}
                required
                inputProps={{ min: 0, step: "any" }}
              />
            </Grid>
          </Grid>
          <Button 
            type="submit" 
            variant="contained" 
            color="primary" 
            fullWidth
            size="large"
            sx={{ 
              mt: 3,
              mb: 2
            }}
            >
            Расчет
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default App;