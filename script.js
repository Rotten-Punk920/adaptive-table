$(document).ready(function() {
    const $table = $('#myTable');
    const $headerCells = $table.find('thead th');

    // При изменении размера окна
    $(window).on('resize', function() {
        if ($(window).width() <= 768) {
            makeResponsive();
        } else {
            resetTable();
        }
    });

    // Инициализация при загрузке
    if ($(window).width() <= 768) {
        makeResponsive();
    }

    // Функция, которая делает таблицу адаптивной
    function makeResponsive() {
        $table.find('tbody tr').each(function(index) {
            const $row = $(this);
            const $cells = $row.find('td');

            // Проверяем, не обработана ли строка уже
            if (!$row.hasClass('responsive')) {
                $row.addClass('responsive');

                // Создаем новый контент для строки
                let newContent = `<div class="card">`;
                newContent += `<div class="card-header">${index + 1}.</div>`; // Номер строки
                newContent += `<div class="card-body">`;

                $cells.each(function(cellIndex) {
                    const cellText = $(this).text();
                    const headerText = $headerCells.eq(cellIndex).text();

                    // Для каждого поля создается пара "лейбл: значение", где лейбл слева
                    newContent += `<div class="field"><span class="label">${headerText}:</span> <span class="value">${cellText}</span></div>`;
                });

                newContent += `</div></div>`; 

                $row.html(newContent);
            }
        });
    }

    // Функция, которая возвращает таблицу к нормальному виду
    function resetTable() {
        $table.find('tbody tr').each(function() {
            if ($(this).hasClass('responsive')) {
                const $row = $(this);
                const $cells = $row.find('.value'); // Получаем все значения

                // Восстанавление исходной структуры
                let originalCells = '';
                $cells.each(function() {
                    originalCells += `<td>${$(this).text()}</td>`;
                });

                $row.removeClass('responsive').html(originalCells);
            }
        });
    }
});