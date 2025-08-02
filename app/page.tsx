"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, Users, Shield, Code, Gavel, Star } from "lucide-react"

export default function CodigoEticaProfesional() {
  const firmas = [
    {
      nombre: "José Alberto Delgado Cruz",
      imagen: "/firmas/delgado.jpg", // Solo reemplaza este archivo en public/firmas/
    },
    {
      nombre: "José María Samos Pech",
      imagen: "/firmas/chema.jpg", // Solo reemplaza este archivo en public/firmas/
    },
    {
      nombre: "Dalai del Carmen Pacheco Rivas",
      imagen: "/firmas/dalai.jpg", // Solo reemplaza este archivo en public/firmas/
    },
  ]

  const principios = [
    {
      titulo: "Integridad",
      descripcion: "Actuar con honestidad y transparencia en todas las actividades profesionales.",
      icono: <Shield className="w-6 h-6" />,
    },
    {
      titulo: "Responsabilidad",
      descripcion: "Asumir las consecuencias de mis acciones y decisiones profesionales.",
      icono: <Users className="w-6 h-6" />,
    },
    {
      titulo: "Respeto por la Dignidad Humana",
      descripcion: "Desarrollar tecnología que respete los derechos fundamentales de las personas.",
      icono: <Star className="w-6 h-6" />,
    },
    {
      titulo: "Confidencialidad y Privacidad",
      descripcion: "Proteger la información personal y confidencial de usuarios y clientes.",
      icono: <Shield className="w-6 h-6" />,
    },
    {
      titulo: "Excelencia Profesional",
      descripcion: "Mantener un compromiso constante con la calidad y mejora continua.",
      icono: <Code className="w-6 h-6" />,
    },
    {
      titulo: "Transparencia y Honestidad",
      descripcion: "Comunicar de manera clara y veraz sobre capacidades y limitaciones.",
      icono: <FileText className="w-6 h-6" />,
    },
    {
      titulo: "Sostenibilidad Digital",
      descripcion: "Desarrollar soluciones tecnológicas responsables con el medio ambiente.",
      icono: <Gavel className="w-6 h-6" />,
    },
  ]

  const normasConducta = [
    {
      categoria: "Conducta Personal y Profesional",
      items: ["Formación continua", "Honestidad intelectual", "Competencia profesional"],
    },
    {
      categoria: "Conducta con Colegas y Equipos",
      items: ["Colaboración constructiva", "Mentoría y conocimiento compartido", "Resolución de conflictos"],
    },
    {
      categoria: "Conducta con Clientes y Usuarios",
      items: ["Orientación al usuario", "Transparencia en comunicación", "Protección de datos"],
    },
    {
      categoria: "Uso Ético de la Tecnología",
      items: ["Desarrollo de software responsable", "Inteligencia Artificial ética", "Seguridad cibernética"],
    },
    {
      categoria: "Conducta ante la Ley y la Sociedad",
      items: ["Cumplimiento legal", "Responsabilidad social", "Denuncia de prácticas no éticas"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-2xl">
        <div className="container mx-auto px-6 py-12 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-sm">
              <FileText className="w-12 h-12" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Código de Ética Profesional</h1>
          <p className="text-xl mb-6 text-blue-100">Compromiso como Futuro Ingeniero en Software</p>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <p>
                  <strong>Equipo:</strong> José Alberto Delgado Cruz, José María Samos Pech, Dalai del Carmen Pacheco Rivas
                </p>
                <p>
                  <strong>Carrera:</strong> Ingeniería en Software — <strong>Grupo:</strong> 3B
                </p>
              </div>
              <div>
                <p>
                  <strong>Docente:</strong> Laura Espadas Herrera
                </p>
                <p>
                  <strong>Fecha:</strong> 1º de Agosto del 2025
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Introducción */}
        <Card className="mb-12 border-0 shadow-xl bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-3xl font-bold text-blue-800 mb-4">Introducción</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-700 leading-relaxed text-center max-w-4xl mx-auto">
              Un código de ética profesional es un conjunto de principios, valores y normas de conducta que guían el
              comportamiento de un profesional en el ejercicio de su carrera. Como futuros ingenieros en software, nos
              comprometemos a seguir estos principios fundamentales que definirán nuestra práctica profesional y nuestro
              impacto en la sociedad.
            </p>
          </CardContent>
        </Card>

        {/* Principios Éticos */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">Principios Éticos Fundamentales</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {principios.map((principio, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white/90 backdrop-blur-sm hover:scale-105"
              >
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-3">
                    <div className="bg-blue-100 p-3 rounded-full text-blue-600">{principio.icono}</div>
                  </div>
                  <CardTitle className="text-xl font-semibold text-blue-800">{principio.titulo}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-center leading-relaxed">{principio.descripcion}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Normas de Conducta */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">Normas de Conducta Profesional</h2>
          <div className="grid lg:grid-cols-2 gap-6">
            {normasConducta.map((norma, index) => (
              <Card key={index} className="border-0 shadow-lg bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-blue-700">{norma.categoria}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {norma.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center text-gray-700">
                        <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 flex-shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Cláusulas Especiales */}
        <Card className="mb-12 border-0 shadow-xl bg-gradient-to-r from-blue-50 to-white">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-blue-800 text-center">Cláusulas Especiales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-blue-800 mb-2">Compromiso con la Inclusión Digital</h3>
                <p className="text-gray-600 text-sm">Desarrollar tecnología accesible para todos</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Code className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-blue-800 mb-2">Innovación Responsable</h3>
                <p className="text-gray-600 text-sm">Crear soluciones que beneficien a la sociedad</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-blue-800 mb-2">Educación y Concienciación</h3>
                <p className="text-gray-600 text-sm">Promover el uso ético de la tecnología</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Compromisos Finales y Firmas */}
        <Card className="border-0 shadow-xl bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-blue-800 text-center">Compromisos Finales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {firmas.map((firma, index) => (
                <div key={index} className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-1">
                      <h3 className="font-semibold text-blue-800 text-xl mb-2">{firma.nombre}</h3>
                      <p className="text-gray-600">Fecha: {new Date().toLocaleDateString("es-ES")}</p>
                    </div>
                    <div className="flex-1 flex justify-center md:justify-end">
                      <div className="bg-white p-4 rounded-lg border-2 border-blue-200 shadow-sm">
                        <p className="text-sm text-blue-600 mb-2 text-center">Firma Digital:</p>
                        <div className="w-48 h-24 border border-gray-300 rounded bg-gray-50 flex items-center justify-center overflow-hidden">
                          <img
                            src={firma.imagen || "/placeholder.svg"}
                            alt={`Firma de ${firma.nombre}`}
                            className="max-w-full max-h-full object-contain"
                            onError={(e) => {
                              // Si la imagen no existe, muestra un placeholder
                              e.currentTarget.src = "/placeholder.svg?height=96&width=192&text=Firma+Pendiente"
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="bg-gradient-to-r from-blue-100 to-blue-50 p-8 rounded-2xl border border-blue-200">
                <p className="text-xl italic text-blue-800 font-medium mb-4">
                  "La tecnología es mejor cuando acerca a las personas."
                </p>
                <p className="text-blue-600">— Matt Mullenweg</p>
              </div>
            </div>

            <div className="mt-8 flex justify-center">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
                <Download className="w-5 h-5 mr-2" />
                Descargar Documento
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="bg-blue-800 text-white py-8 mt-16">
        <div className="container mx-auto px-6 text-center">
          <p className="text-blue-100">© 2025 TecDeSoftware — Blog ético y profesional hecho con 💻 y 🌟</p>
        </div>
      </footer>
    </div>
  )
}
