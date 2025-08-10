import React from 'react'

const ServiceCard = ({
    service
}) => {
  return (
    <article className="border rounded-xl mb-2 p-8 hover:shadow-lg transition-shadow flex flex-col">
        <div className="text-customColor mb-5 flex justify-center" aria-hidden="true">
            <span className="w-12 h-12">
                {service.icon}
            </span>
        </div>
        <h3 className="text-xl font-semibold mb-4 text-center">{service.title}</h3>
        <p className="flex-grow text-center leading-relaxed">
            {service.description}
        </p>
    </article>
  )
}

export default ServiceCard