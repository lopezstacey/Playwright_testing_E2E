const { test, expect } = require('@playwright/test');

// Tracking de resultados
const testResults = {
  'Crear una nota': null,
  'La nota sigue después de recargar': null,
  'El color se aplica correctamente': null,
  'Eliminar una nota': null
};

test.beforeEach(async ({ page }) => {

  await page.goto('http://127.0.0.1:5500');

  await page.evaluate(() => {
    localStorage.clear();
  });

  await page.reload();
});

test('Crear una nota', async ({ page }) => {

  await page.fill('#titulo', 'Mi Nota');
  await page.fill('#texto', 'Texto de prueba');

  await page.selectOption('#color', 'lightblue');

  await page.click('#guardar');

  await expect(page.locator('.nota')).toContainText('Mi Nota');
});

test('La nota sigue después de recargar', async ({ page }) => {

  await page.fill('#titulo', 'Persistencia');
  await page.fill('#texto', 'Guardada');
    await page.selectOption('#color', 'lightpink');
  await page.selectOption('#icono', '⭐');

  await page.click('#guardar');

  await page.reload();

  await expect(page.locator('.nota')).toContainText('Persistencia');
});

test('El color se aplica correctamente', async ({ page }) => {

  await page.fill('#titulo', 'Color');

  await page.fill('#texto', 'verde');

  await page.selectOption('#color', 'lightgreen');

  await page.selectOption('#icono', '🔥');

  await page.click('#guardar');

  const nota = page.locator('.nota').last();

  await expect(nota).toHaveCSS(
    'background-color',
    'rgb(144, 238, 144)'
  );
});

test('Eliminar una nota', async ({ page }) => {

  await page.fill('#titulo', 'Nota 1');

  await page.fill('#texto', 'Matematicas');

  await page.selectOption('#color', 'lightblue');

  await page.selectOption('#icono', '📝');

  await page.click('#guardar');

  await page.fill('#titulo', 'Nota 2');

  await page.fill('#texto', 'Fisica');

  await page.selectOption('#color', 'lightgreen');

  await page.selectOption('#icono', '⭐');

  await page.click('#guardar');

  await expect(page.locator('.nota')).toHaveCount(2);

  await page.locator('.nota button').first().click();

  await expect(page.locator('.nota')).toHaveCount(1);

  await expect(page.locator('.nota')).toContainText('Nota 2');
});

test.afterEach(async ({ }, result) => {
  testResults[result.title] = result.status === 'passed' ? true : false;
});

test.afterAll(async ({ browser }) => {
  const passed = Object.values(testResults).filter(r => r === true).length;
  const failed = Object.values(testResults).filter(r => r === false).length;
  const total = passed + failed;

  console.log('\n');
  console.log('╔═════════════════════════════════════════════════════════╗');
  console.log('║          REPORTE DE PRUEBAS AUTOMATIZADAS               ║');
  console.log('╠═════════════════════════════════════════════════════════╣');
  
  Object.entries(testResults).forEach(([name, status]) => {
    const icon = status === true ? '✓ ' : status === false ? '✗ ' : '?';
    const line = `║ ${icon} ${name.padEnd(52)} ║`;
    console.log(line);
  });
  
  console.log('╠═════════════════════════════════════════════════════════╣');
  
  if (failed === 0) {
    console.log('║           🎉 TODOS LOS TESTS PASARON 🎉                 ║');
    console.log(`║                ${passed} pruebas exitosas                       ║`);
  } else {
    console.log(`║ ${failed} TEST(S) FALLARON - ${passed} PASARON                          ║`);
    console.log('║ Fallos:                                                 ║');
    Object.entries(testResults).forEach(([name, status]) => {
      if (status === false) {
        const failLine = `║   ✗ ${name}`.padEnd(61) + '║';
        console.log(failLine);
      }
    });
  }

  console.log('╚═════════════════════════════════════════════════════════╝');
  console.log('\n');
});