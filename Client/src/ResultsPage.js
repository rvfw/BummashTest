import React from 'react';
import {
  Container,
  Paper,
  Typography,
  Grid,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Button
} from '@mui/material';

const ResultsPage = ({ inputData,resultData, onBack }) => {
  if (!inputData || !resultData) {
    return (
      <Container>
        <Typography variant="h6" color="error">
          Ошибка при расчете данных
        </Typography>
        <Button variant="contained" onClick={onBack}>
          Назад к форме
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Button 
        variant="outlined" 
        onClick={onBack}
        sx={{ mb: 2 }}
      >
        Назад к расчету
      </Button>

      <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center">
          Результаты расчета
        </Typography>

      <Grid container spacing={2} sx={{ marginBottom: 3 }}>
        <Grid item xs={12} sm={6} md={5} mt={5} lg={4}>
          <Box sx={{ position: 'relative' }}>
          <Box
            component="img"
            src="/blueprints/Results.png"
            sx={{
              width: '100%',
              maxWidth: 700,
            }}
          />
            <Typography
              variant='h5'
              sx={{
                position: 'absolute',
                top: '-10%',
                font:20,
              }}>
            Размер - без пробы
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '2%',
                left: '2%',
              }}>
            Выше стрелки - размеры детали
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '8%',
                left: '2%',
              }}>
            Ниже стрелки - размеры поковки
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '2%',
                left: '60%',
              }}>
            Масса номинал {resultData.nominalMass.toFixed(3)} тонны
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '8%',
                left: '60%',
              }}>
            Масса максимал {resultData.maximumMass.toFixed(3)} тонны
            </Typography>

            <Typography
              sx={{
                position: 'absolute',
                top: '27%',
                left: '47%',
              }}>
            Ø {resultData.detailInnerDiameter}
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '33%',
                left: '45%',
              }}>
            {resultData.workpieceInnerDiameter.value} ± {resultData.workpieceInnerDiameter.deviations}
            </Typography>

            <Typography
              sx={{
                position: 'absolute',
                top: '50%',
                left: '91%',
                transform: 'rotate(-90deg)',
              }}>
            {resultData.workpieceHeight.value}
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '50%',
                left: '88%',
                transform: 'rotate(-90deg)',
              }}>
            {inputData.height}
            </Typography>

            <Typography
              sx={{
                position: 'absolute',
                top: '75%',
                left: '46%',
              }}>
            Ø {inputData.diameter}
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '81%',
                left: '45%',
              }}>
            {resultData.workpieceDiameter.value} ± {resultData.workpieceDiameter.deviations}
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} sm={6} md={5} mt={5} lg={4}>
          <Box sx={{ position: 'relative' }}>
          <Box
            component="img"
            src="/blueprints/Results.png"
            sx={{
              width: '100%',
              maxWidth: 700,
            }}
          />
            <Typography
              variant='h5'
              sx={{
                position: 'absolute',
                top: '-10%',
                font:20,
              }}>
            Размер - с пробой
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '2%',
                left: '2%',
              }}>
            Выше стрелки - размеры детали
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '8%',
                left: '2%',
              }}>
            Ниже стрелки - размеры поковки
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '2%',
                left: '60%',
              }}>
            Масса номинал {resultData.nominalMassWithAllowance.toFixed(3)} тонны
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '8%',
                left: '60%',
              }}>
            Масса максимал {resultData.maximumMassWithAllowance.toFixed(3)} тонны
            </Typography>

            <Typography
              sx={{
                position: 'absolute',
                top: '27%',
                left: '47%',
              }}>
            Ø {resultData.detailInnerDiameter}
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '33%',
                left: '46%',
              }}>
            {resultData.workpieceInnerDiameterWithAllowance.value} ± {resultData.workpieceInnerDiameterWithAllowance.deviations}
            </Typography>

            <Typography
              sx={{
                position: 'absolute',
                top: '50%',
                left: '91%',
                transform: 'rotate(-90deg)',
              }}>
            {resultData.workpieceHeightWithAllowance.value}
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '50%',
                left: '88%',
                transform: 'rotate(-90deg)',
              }}>
            {inputData.height}
            </Typography>

            <Typography
              sx={{
                position: 'absolute',
                top: '75%',
                left: '46%',
              }}>
            Ø {inputData.diameter}
            </Typography>
            <Typography
              sx={{
                position: 'absolute',
                top: '81%',
                left: '45%',
              }}>
            {resultData.workpieceDiameterWithAllowance.value} ± {resultData.workpieceDiameterWithAllowance.deviations}
            </Typography>
          </Box>
        </Grid>
      </Grid>

  

        <Grid container spacing={5}>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Основные параметры
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Высота H1</strong></TableCell>
                    <TableCell>{resultData.h1} мм</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Высота H2</strong></TableCell>
                    <TableCell>{resultData.h2} мм</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Диаметр детали</strong></TableCell>
                    <TableCell>{resultData.detailDiameter} мм</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Внутренний диаметр детали</strong></TableCell>
                    <TableCell>{resultData.detailInnerDiameter} мм</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Масса и объем
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Номинальная масса</strong></TableCell>
                    <TableCell>{resultData.nominalMass.toFixed(3)} т</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Максимальная масса</strong></TableCell>
                    <TableCell>{resultData.maximumMass.toFixed(3)} т</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Номинальная масса с пробой</strong></TableCell>
                    <TableCell>{resultData.nominalMassWithAllowance.toFixed(3)} т</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Максимальная масса с пробой</strong></TableCell>
                    <TableCell>{resultData.maximumMassWithAllowance.toFixed(3)} т</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Припуски на обработку
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Припуск 1</strong></TableCell>
                    <TableCell>
                      {resultData.allowance1.value} ± {resultData.allowance1.deviations} мм
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Припуск 2</strong></TableCell>
                    <TableCell>
                      {resultData.allowance2.value} ± {resultData.allowance2.deviations} мм
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
              Размеры заготовки
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableBody>
                  <TableRow>
                    <TableCell><strong>Высота заготовки</strong></TableCell>
                    <TableCell>
                      {resultData.workpieceHeight.value} ± {resultData.workpieceHeight.deviations} мм
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Диаметр заготовки</strong></TableCell>
                    <TableCell>
                      {resultData.workpieceDiameter.value} ± {resultData.workpieceDiameter.deviations} мм
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Внутренний диаметр заготовки</strong></TableCell>
                    <TableCell>
                      {resultData.workpieceInnerDiameter.value} ± {resultData.workpieceInnerDiameter.deviations} мм
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Высота заготовки с пробой</strong></TableCell>
                    <TableCell>
                      {resultData.workpieceHeightWithAllowance.value} ± {resultData.workpieceHeightWithAllowance.deviations} мм
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Диаметр заготовки с пробой</strong></TableCell>
                    <TableCell>
                      {resultData.workpieceDiameterWithAllowance.value} ± {resultData.workpieceDiameterWithAllowance.deviations} мм
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell><strong>Внутренний диаметр заготовки с пробой</strong></TableCell>
                    <TableCell>
                      {resultData.workpieceInnerDiameterWithAllowance.value} ± {resultData.workpieceInnerDiameterWithAllowance.deviations} мм
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ResultsPage;