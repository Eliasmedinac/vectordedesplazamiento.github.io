<script>
        const secciones = document.querySelectorAll("section[id]");
        const links = document.querySelectorAll(".menu a");
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                const id = entry.target.getAttribute("id");
                if (entry.isIntersecting) {
                    links.forEach(link => link.classList.remove("activo"));
                    const actual = document.querySelector(`.menu a[href="#${id}"]`);
                    if (actual) actual.classList.add("activo");
                }
            });
        }, {
            threshold: 0.45
        });
        secciones.forEach(sec => observer.observe(sec));
    </script>

    <!-- -------------------- SCRIPT tabla de los productos -------------------- -->
    <script>
        function openTab(tabName) {
            document.querySelectorAll(".tab-button").forEach(btn => btn.classList.remove("active"));
            document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
            event.target.classList.add("active");
            document.getElementById(tabName).classList.add("active");
        }
    </script>


    <!-- -------------------- SCRIPT cuestionario -------------------- -->
    <script>
        function abrirModal(id) {
            document.getElementById(id).style.display = "block";
        }

        function cerrarModal(id) {
            document.getElementById(id).style.display = "none";
        }

        function calificar() {

            let correctas = {
                p1: "b",
                p2: "a",
                p3: "c",
                p4: "v",
                p5: "a",
            };

            let aciertos = 0;

            // Revisar pregunta por pregunta
            for (let p in correctas) {
                let opciones = document.getElementsByName(p);
                let seleccion = null;

                for (let i = 0; i < opciones.length; i++) {
                    if (opciones[i].checked) {
                        seleccion = opciones[i].value;
                        break;
                    }
                }

                if (seleccion === correctas[p]) {
                    aciertos++;
                }
            }

            // Mostrar resultado en el modal emergente
            document.getElementById("textoResultado").textContent =
                "Tu calificación es: " + aciertos + " / 5";

            abrirModal("modalResultado");
        }

        function reintentar() {
            // Deseleccionar todas las opciones
            let radios = document.querySelectorAll("input[type=radio]");
            radios.forEach(r => r.checked = false);

            cerrarModal("modalResultado");
        }
    </script>

    <script>
        window.MathJax = {
            tex: {
                packages: { '[+]': ['html'] },
            },
            loader: {
                load: ['[tex]/html']
            }
        };
    </script>

    <script src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js">
    </script>

    <script>
        function togglePanel() {
            const panelContent = document.getElementById('panelContent');
            const toggleBtn = document.querySelector('.toggle-btn');

            panelContent.classList.toggle('expanded');
            toggleBtn.classList.toggle('rotated');
        }
    </script>

    <script>
        // Script para el modal de elasticidad
        function openTabElasticidad(tabName) {
            // Ocultar todas las pestañas
            document.querySelectorAll('.tab-content').forEach(tab => {
                tab.classList.remove('active');
            });

            // Desactivar todos los botones
            document.querySelectorAll('.tab-button').forEach(btn => {
                btn.classList.remove('active');
            });

            // Mostrar la pestaña seleccionada
            document.getElementById(tabName).classList.add('active');

            // Activar el botón correspondiente
            event.target.classList.add('active');

            // Ocultar todas las soluciones al cambiar de pestaña
            document.querySelectorAll('.solution-content').forEach(content => {
                content.style.display = 'none';
            });
            document.querySelectorAll('.toggle-solution-btn').forEach(btn => {
                btn.classList.remove('active');
                btn.querySelector('.btn-text').textContent = 'Mostrar Solución';
                btn.querySelector('.arrow').style.transform = 'rotate(0deg)';
            });
        }

        function togglePanel() {
            const panelContent = document.getElementById('panelContent');
            const toggleBtn = document.querySelector('.toggle-btn');

            if (panelContent.classList.contains('expanded')) {
                panelContent.classList.remove('expanded');
                toggleBtn.classList.remove('rotated');
            } else {
                panelContent.classList.add('expanded');
                toggleBtn.classList.add('rotated');
            }
        }

        function toggleSolution(solutionId) {
            const solutionContent = document.getElementById(solutionId);
            const toggleBtn = event.currentTarget;
            const arrow = toggleBtn.querySelector('.arrow');
            const btnText = toggleBtn.querySelector('.btn-text');

            if (solutionContent.style.display === 'none' || solutionContent.style.display === '') {
                solutionContent.style.display = 'block';
                toggleBtn.classList.add('active');
                btnText.textContent = 'Ocultar Solución';
                arrow.style.transform = 'rotate(180deg)';
            } else {
                solutionContent.style.display = 'none';
                toggleBtn.classList.remove('active');
                btnText.textContent = 'Mostrar Solución';
                arrow.style.transform = 'rotate(0deg)';
            }

            // Forzar re-renderizado de MathJax después de mostrar el contenido
            if (window.MathJax) {
                setTimeout(() => {
                    MathJax.typesetPromise();
                }, 100);
            }
        }
    </script>

    <!-- ===================== SCRIPT PARA EL CUESTIONARIO ===================== -->
    <script>
        // Respuestas correctas
        const respuestasCorrectas = {
            q1: "a", // Vector de desplazamiento como diferencia entre posiciones
            q2: "b", // Tensor de deformación se deriva del desplazamiento
            q3: "d", // Ecuación de Navier en notación vectorial
            q4: "c", // Tensor de deformación infinitesimal
            q5: "a"  // 3 ecuaciones de elasticidad
        };

        function calificarCuestionarioElasticidad() {
            let puntuacion = 0;
            const totalPreguntas = 5;
            const detalles = [];

            // Verificar cada pregunta
            for (let i = 1; i <= totalPreguntas; i++) {
                const pregunta = `q${i}`;
                const opciones = document.getElementsByName(pregunta);
                let seleccionada = null;
                let elementoSeleccionado = null;

                // Encontrar la opción seleccionada
                for (let opcion of opciones) {
                    if (opcion.checked) {
                        seleccionada = opcion.value;
                        elementoSeleccionado = opcion.closest('.option');
                        break;
                    }
                }

                // Marcar como correcta o incorrecta
                if (elementoSeleccionado) {
                    if (seleccionada === respuestasCorrectas[pregunta]) {
                        puntuacion++;
                        elementoSeleccionado.classList.add('correct-answer');

                        detalles.push(`
                    <div style="margin-bottom: 15px; padding: 15px; background: #d4edda; border-radius: 6px; border-left: 4px solid #28a745;">
                        <strong>✅ Pregunta ${i}: Correcta</strong>
                        <p style="margin: 5px 0 0 0; color: #155724;">Tu respuesta es correcta.</p>
                    </div>
                `);
                    } else {
                        elementoSeleccionado.classList.add('incorrect-answer');

                        // Encontrar la opción correcta y marcarla
                        const opcionCorrecta = document.querySelector(`input[name="${pregunta}"][value="${respuestasCorrectas[pregunta]}"]`);
                        if (opcionCorrecta) {
                            opcionCorrecta.closest('.option').classList.add('correct-option');
                        }

                        detalles.push(`
                    <div style="margin-bottom: 15px; padding: 15px; background: #f8d7da; border-radius: 6px; border-left: 4px solid #dc3545;">
                        <strong>❌ Pregunta ${i}: Incorrecta</strong>
                        <p style="margin: 5px 0 0 0; color: #721c24;">Revisa la respuesta correcta marcada en verde.</p>
                    </div>
                `);
                    }
                } else {
                    // Si no se seleccionó ninguna opción
                    detalles.push(`
                <div style="margin-bottom: 15px; padding: 15px; background: #fff3cd; border-radius: 6px; border-left: 4px solid #ffc107;">
                    <strong>⚠️ Pregunta ${i}: No respondida</strong>
                    <p style="margin: 5px 0 0 0; color: #856404;">No seleccionaste ninguna opción.</p>
                </div>
            `);
                }
            }

            // Calcular porcentaje
            const porcentaje = Math.round((puntuacion / totalPreguntas) * 100);

            // Mensaje según puntuación
            let mensaje = "";
            if (porcentaje >= 90) {
                mensaje = "¡Excelente! Dominas completamente el tema. 🎉";
            } else if (porcentaje >= 70) {
                mensaje = "¡Muy bien! Tienes un buen entendimiento del tema. 👍";
            } else if (porcentaje >= 50) {
                mensaje = "Buen intento. Revisa los temas que necesitas reforzar. 📚";
            } else {
                mensaje = "Es recomendable repasar el material antes de continuar. 🔄";
            }

            // Mostrar resultados
            document.getElementById('puntuacionFinal').innerHTML = `${puntuacion}/${totalPreguntas}`;
            document.getElementById('mensajeResultado').innerHTML = `
        <div style="margin-bottom: 10px;">${mensaje}</div>
        <div style="font-size: 20px; font-weight: bold; color: #B03030;">${porcentaje}%</div>
    `;

            // Mostrar barra de progreso
            const barraProgreso = `
        <div style="margin: 15px 0;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
                <span>Progreso:</span>
                <span>${porcentaje}%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${porcentaje}%;"></div>
            </div>
        </div>
    `;

            document.getElementById('detallesResultado').innerHTML = barraProgreso + detalles.join('');

            // Mostrar sección de resultados
            document.getElementById('resultadoCuestionarioElasticidad').style.display = 'block';

            // Desplazar hacia los resultados
            document.getElementById('resultadoCuestionarioElasticidad').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        function reiniciarCuestionarioElasticidad() {
            // Limpiar selecciones
            document.querySelectorAll('input[type="radio"]').forEach(radio => {
                radio.checked = false;
            });

            // Limpiar clases de estilo
            document.querySelectorAll('.option').forEach(option => {
                option.classList.remove('correct-answer', 'incorrect-answer', 'correct-option');
            });

            // Ocultar resultados
            document.getElementById('resultadoCuestionarioElasticidad').style.display = 'none';

            // Desplazar al inicio del cuestionario
            document.getElementById('quizElasticidadForm').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }

        function cerrarResultadoElasticidad() {
            document.getElementById('resultadoCuestionarioElasticidad').style.display = 'none';
        }

        // Añade esta función para abrir el modal desde el botón
        function abrirCuestionarioElasticidad() {
            document.getElementById('modalCuestionarioElasticidad').style.display = 'block';
            // Reiniciar al abrir
            reiniciarCuestionarioElasticidad();
        }
    </script>