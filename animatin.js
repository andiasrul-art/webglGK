var gl,
    shaderProgram,
    vertices,
    vertexCount = 5000;

initGL();
createShaders();
createVertices();
draw();

function initGL() {
    var canvas = document.getElementById("canvas");
    console.log(canvas);
    gl = canvas.getContext("webgl");
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(1, 1, 1, 1);
}

function createShaders() {
    var vertexShader = getShader(gl, "shader-vs");
    var fragmentShader = getShader(gl, "shader-fs");

    shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);
    gl.useProgram(shaderProgram);
}

function createVertices() {
    vertices = [];
    // Mengisi array dengan koordinat x dan y (total 2 * vertexCount elemen)
    for(var i = 0; i < vertexCount; i++) {
        vertices.push(Math.random() * 2 - 1); // x
        vertices.push(Math.random() * 2 - 1); // y
    }

    var buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    // Menggunakan gl.STATIC_DRAW meskipun akan diubah, karena gl.bufferSubData akan menangani pembaruan
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

    var coords = gl.getAttribLocation(shaderProgram, "coords");
    // Menggunakan 2 untuk komponen x dan y (2D)
    gl.vertexAttribPointer(coords, 2, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(coords);
    // gl.bindBuffer(gl.ARRAY_BUFFER, null); // Tidak perlu membatalkan ikatan, karena buffer akan diperbarui di draw()

    var pointSize = gl.getAttribLocation(shaderProgram, "pointSize");
    gl.vertexAttrib1f(pointSize, 1);

    var color = gl.getUniformLocation(shaderProgram, "color");
    gl.uniform4f(color, 0, 0, 0, 1);
}

function draw() {
    // Memperbarui data posisi vertices
    for(var i = 0; i < vertexCount * 2; i += 2) {
        vertices[i] += Math.random() * 0.01 - 0.005; // Perubahan pada x
        vertices[i + 1] += Math.random() * 0.01 - 0.005; // Perubahan pada y
    }

    // Memperbarui hanya sebagian data buffer yang telah diikat
    // gl.bufferData harus menggunakan gl.DYNAMIC_DRAW jika ingin mengubah ukurannya, 
    // tetapi gl.bufferSubData dapat digunakan untuk memperbarui isinya.
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, new Float32Array(vertices));
    
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, vertexCount);

    requestAnimationFrame(draw);
}

/*
* https://developer.mozilla.org/en-
* US/docs/Web/API/WebGL_API/Tutorial/Adding_2D_content_to_a_WebGL_
* context
*/
function getShader(gl, id) {
    var shaderScript, theSource, currentChild, shader;

    shaderScript = document.getElementById(id);

    if (!shaderScript) {
        return null;
    }

    theSource = "";
    currentChild = shaderScript.firstChild;

    while (currentChild) {
        if (currentChild.nodeType == currentChild.TEXT_NODE) {
            theSource += currentChild.textContent;
        }
        currentChild = currentChild.nextSibling;
    }

    if (shaderScript.type == "x-shader/x-fragment") {
        shader = gl.createShader(gl.FRAGMENT_SHADER);
    } else if (shaderScript.type == "x-shader/x-vertex") {
        shader = gl.createShader(gl.VERTEX_SHADER);
    } else {
        // Unknown shader type
        return null;
    }

    gl.shaderSource(shader, theSource);

    // Compile the shader program
    gl.compileShader(shader);

    // See if it compiled successfully
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        alert("An error occurred compiling the shaders: " +
            gl.getShaderInfoLog(shader));
        return null;
    }

    return shader;
}