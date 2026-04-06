import { useData } from "@/hooks/use-data";                                                                  
import CarCard from "./CarCard";                                                                             
import { useTranslation } from "react-i18next";                                                              
import {                                                                                                     
  Carousel,                                                                                                  
  CarouselContent,                                                                                           
  CarouselItem,                                                                                              
  CarouselNext,                                                                                              
  CarouselPrevious,                                                                                          
} from "@/components/ui/carousel";                                                                           
                                                                                                             
const LuxurySection = () => {                                                                                
  const { t } = useTranslation();                                                                            
  const { cars } = useData();                                                                                
                                                                                                             
  // Фильтруем по полю is_luxury из Supabase                                                                 
  const displayCars = cars.filter((car) => car.is_luxury);                                                   
                                                                                                             
  if (displayCars.length === 0) return null;                                                                 
                                                                                                             
  return (                                                                                                   
    <section className="bg-white px-4 py-20 text-[#333] md:px-6 xl:px-10">                                   
      <div className="w-full">                                                                               
        <div className="mx-auto max-w-4xl text-center">                                                      
          <h2 className="text-3xl font-bold tracking-[-0.03em] text-[#d3ad57] md:text-[42px]                 
:text-[48px]">                                                                                               
            {t("luxury_promo.title")}                                                                        
          </h2>                                                                                              
          <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-[#655f58] md:text-[16px]">   
            {t("luxury_promo.subtitle")}                                                                     
          </p>                                                                                               
        </div>                                                                                               
                                                                                                             
        <div className="mt-16 px-2 md:px-4 lg:px-6">                                                         
          <Carousel opts={{ align: "start", loop: true }} className="w-full">                                
            <CarouselContent className="-ml-4">                                                              
              {displayCars.map((car) => (                                                                    
                <CarouselItem key={car.id} className="pl-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">          
                  <CarCard car={car} />                                                                      
                </CarouselItem>                                                                              
              ))}                                                                                            
            </CarouselContent>                                                                               
            <div className="hidden xl:block">                                                                
              <CarouselPrevious className="-left-4 h-12 w-12 border-[#e8dfd1] bg-white/80 text-[#caa24e]     
ckdrop-blur-sm hover:bg-white hover:text-[#caa24e]" />                                                       
              <CarouselNext className="-right-4 h-12 w-12 border-[#e8dfd1] bg-white/80 text-[#caa24e]        
ckdrop-blur-sm hover:bg-white hover:text-[#caa24e]" />                                                       
            </div>                                                                                           
          </Carousel>                                                                                        
        </div>                                                                                               
      </div>                                                                                                 
    </section>                                                                                               
  );                                                                                                         
};                                                                                                           
                                                                                                             
export default LuxurySection;                                                                                