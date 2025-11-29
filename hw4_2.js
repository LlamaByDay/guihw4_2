// github.com/llamabyday

var hMinBox = document.getElementById('horizontalMin');
var hMaxBox = document.getElementById('horizontalMax');
var vMinBox = document.getElementById('verticalMin');
var vMaxBox = document.getElementById('verticalMax');
var hSlider = $("#sliderHorizontal");
var vSlider = $("#sliderVertical");
var multTable = document.getElementById('multTable');
var tableScroll = document.getElementById('tableScroll');
var numTables = 0;
var tableIndices = [];

$("#tabContainer").tabs();

hSlider.slider({
    values: [-99,99],
    range: true,
    min: -99,
    max: 99,
    step: 1,
    slide: function(event, ui) {
        hMinBox.value = ui.values[0];
        hMaxBox.value = ui.values[1];
        
    },
    change: function(event, ui) { //Making sure the validator catches slider changes
        formValidator.element(hMinBox);
        formValidator.element(hMaxBox);
        forceSubmit();
    }
});

vSlider.slider({
    values: [-99,99],
    range: true,
    min: -99,
    max: 99,
    step: 1,
    slide: function(event, ui) {
        vMinBox.value = ui.values[0];
        vMaxBox.value = ui.values[1];
        
    },
    change: function(event, ui) {
        formValidator.element(vMinBox);
        formValidator.element(vMaxBox);
        forceSubmit();
    }
});

//All of these are to prevent values entered in the field from setting the slider to an impossible position--range style sliders must keep their values in order
$("#horizontalMin").on("change", function(e) {
    if ($("#horizontalMin").valid()) {
        hSlider.slider("values", 0, hMinBox.value);
    }
});

$("#horizontalMax").on("change", function(e) {
    if ($("#horizontalMax").valid()) {
        hSlider.slider("values", 1, hMaxBox.value);
    }
});

$("#verticalMin").on("change", function(e) {
    if ($("#verticalMin").valid()) {
        vSlider.slider("values", 0, vMinBox.value);
    }
});

$("#verticalMax").on("change", function(e) {
    if ($("#verticalMax").valid()) {
        vSlider.slider("values", 1, vMaxBox.value);
    }
});

function forceSubmit() {
    if (vMinBox.value != "" && vMaxBox.value != "" && hMinBox.value != "" && hMaxBox.value != "") {
        $("#rangeForm").trigger("submit");
    }
}

$( "#rangeForm" ).on( "submit", function( event ) {
    //console.log( $( this ).serializeArray() );
    var rangeArray = $(this).serializeArray();
    var hMin = parseInt(rangeArray[0].value);
    var hMax = parseInt(rangeArray[1].value);
    var vMin = parseInt(rangeArray[2].value);
    var vMax = parseInt(rangeArray[3].value);
    var tabbedTableHTML = "";
    
    //var valid = numberValidation(hMin, hMax, vMin, vMax);
    var valid = $("#rangeForm").valid();

    if (valid) {
        var temp; 
        if (hMin > hMax) {
            temp = hMax;
            hMax = hMin;
            hMin = temp;
        }
        if (vMin > vMax) {
            temp = vMax;
            vMax = vMin;
            vMin = temp;
        }
        tabbedTableHTML = createTable(hMin, hMax, vMin, vMax);
        createTab(hMin, hMax, vMin, vMax, tabbedTableHTML);
    }

    event.preventDefault();
} );

function createTable(hMin, hMax, vMin, vMax) {
    const hValues = [];
    const vValues = [];
    for (let i = hMin; i <= hMax; i++) {
        hValues.push(i);
    }
    for (let i = vMin; i <= vMax; i++) {
        vValues.push(i);
    }

    tableStructure = [];
    createTableStructure(tableStructure, hValues, vValues);

    var tableHTML = createTableHTML(tableStructure);
    return tableHTML;
    //multTable.innerHTML = tableHTML;
    //tableScroll.className = "tableScroll";
}

function createTableStructure(table, hValues, vValues) {

    let firstRow = []; //Uniquely define first row
    firstRow.push("");
        for (let j = 0; j < hValues.length; j++) {
            firstRow.push(hValues[j]);
        }
    table.push(firstRow);

    for (let i = 0; i < vValues.length; i++) { //Generally define all following rows
        let row = []; 

        row.push(vValues[i]) //Uniquely define first element of each row

        for (let j = 0; j < hValues.length; j++) { //Generally define all following elements
            row.push(vValues[i]*hValues[j]);
        }
        table.push(row);
    }
}

function createTableHTML(table) {
    var html = "";
    for (let i = 0; i < table.length; i++) {
        html += "<tr>\n";
        for (let j = 0; j < table[i].length; j++) {
            html += "<td>";
            html += table[i][j];
            html += "</td>\n";
        }
        html += "</tr>\n";
    }
    return html;
}

function createTab(hMin, hMax, vMin, vMax, tableHTML) {
    numTables += 1;
    tableIndices.push(numTables);
    $("#tabList").append($(`<li id="tabHeader${numTables}"><a href="#table${numTables}"><span>[${hMin} ${hMax}] [${vMin} ${vMax}]</span></a></li>`).clone()); // Making a new tab button
    var outerTableHTML = `<div class="tableScroll"><table class="multTable">${tableHTML}</table></div>`; //Giving the tableHTML a table
    $("#tabContainer").append($(`<div class="tableTab" id="table${numTables}">${outerTableHTML}</div>`)); //Putting the table in a new tab

    $("#buttonContainer").append($(`<button class="deleteButton" id="deleteButton${numTables}" onclick="deleteTab(${numTables})">Delete Tab [${hMin}-${hMax}] [${vMin}-${vMax}]</button><br>`).clone()); //Creating button to delete new tab
    $("#tabContainer").tabs("refresh");
}

function deleteTab(tableNumber) { //Removing each instanced element for each table
    $(`#tabHeader${tableNumber}`).remove();
    $(`#table${tableNumber}`).remove();
    $(`#deleteButton${tableNumber}`).next().remove();
    $(`#deleteButton${tableNumber}`).remove();
    $("#tabContainer").tabs("refresh");
    tableIndices.splice(tableIndices.indexOf(tableNumber), 1);
}

function deleteAll() { //tableIndices keeps track of all surviving tabs
    for (let i = tableIndices.length; i > 0 ; i--) {
        deleteTab(tableIndices[i-1]);
    }
}