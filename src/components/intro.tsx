import { IonButton, IonContent, IonHeader, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import { Swiper, SwiperSlide, useSwiper } from 'swiper/react';
import 'swiper/css';
import Intro1Svg from "../assets/intro1.svg";
import Intro2Svg from "../assets/intro2.svg";
import Intro3Svg from "../assets/intro3.svg";
import './intro.css';
import React, { Children } from 'react';

interface ContainerProps {
    onFinish: () => void;
}

const SwiperButtonNext = ({ Children }: any) => {
    const swiper = useSwiper();
    return <IonButton onClick={() => swiper.slideNext()}>{Children}</IonButton>
}

const Intro: React.FC<ContainerProps> = ({ onFinish }) => {

    return (
        <Swiper>
            <SwiperSlide>
                <img src={Intro1Svg} alt='Intro 1' />
                <IonText>
                    <h3>Build awesome apps with Ionic UI components 1!</h3>
                </IonText>
                <SwiperButtonNext>Next</SwiperButtonNext>
            </SwiperSlide>
            <SwiperSlide>
                <img src={Intro2Svg} alt='Intro 2' />
                <IonText>
                    <h3>Build awesome apps with Ionic UI components 2!</h3>
                </IonText>
                <SwiperButtonNext>Next</SwiperButtonNext>
            </SwiperSlide>
            <SwiperSlide>
                <img src={Intro3Svg} alt='Intro 3' />
                <IonText>
                    <h3>Build awesome apps with Ionic UI components 3!</h3>
                </IonText>
                <IonButton onClick={() => onFinish()}>Finish</IonButton>
            </SwiperSlide>

        </Swiper>
    );
};

export default Intro;