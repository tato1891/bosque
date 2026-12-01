var APP_DATA = {
  "scenes": [
    {
      "id": "0-vista-area",
      "name": "Vista aérea",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 443.5,
      "initialViewParameters": {
        "yaw": -0.07698174876824382,
        "pitch": -0.04598334182096586,
        "fov": 1.4996545601207187
      },
      "linkHotspots": [
        {
          "yaw": 0.8896814353468869,
          "pitch": 0.22578150980491074,
          "rotation": 0,
          "target": "1-vista-interior"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.21038113495531796,
          "pitch": 0.00290038439388951,
          "title": "Cushicle Suitaloon",
          "text": "Es una propuesta de Archigram, centrada en un traje inflable que actuaba como vivienda personal"
        }
      ]
    },
    {
      "id": "1-vista-interior",
      "name": "Vista Interior",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 443.5,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.9167718226456341,
          "pitch": 0.17282695648314395,
          "rotation": 0,
          "target": "2-vista-exterior"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 0.7435828732563685,
          "pitch": -0.37808747264147513,
          "title": "Funcionalidad&nbsp;",
          "text": "<span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">Su </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">diseño </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">nómada </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">encaja </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">con </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">la </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">movilidad </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">necesaria </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">para </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">evitar </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">impactos </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">en </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">suelos </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">forestales </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">y </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">adaptarse </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">a </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">la </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">microtopografía </span><span class=\"gs_tkn\" style=\"color: rgba(0, 0, 0, 0.8); font-family: roboto, helvetica, sans-serif; font-size: 16px; background-color: rgb(255, 255, 255);\">cambiante.</span>"
        }
      ]
    },
    {
      "id": "2-vista-exterior",
      "name": "Vista exterior",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 443.5,
      "initialViewParameters": {
        "yaw": 0.833205379442088,
        "pitch": 0.10105925211898104,
        "fov": 1.4996545601207187
      },
      "linkHotspots": [
        {
          "yaw": 1.7931206099976773,
          "pitch": 0.33253662538029616,
          "rotation": 0,
          "target": "0-vista-area"
        }
      ],
      "infoHotspots": [
        {
          "yaw": 1.5305764173285406,
          "pitch": -0.0018200954048488427,
          "title": "Capacidad",
          "text": "<font color=\"#000000\" face=\"roboto, helvetica, sans-serif\"><span style=\"font-size: 16px;\">El Suitaloon fue concebido como un traje inflable que se convierte en cámara habitacional para un único usuario, cubriendo sus necesidades básicas de supervivencia</span></font>"
        }
      ]
    }
  ],
  "name": "Cushicle Suitaloon",
  "settings": {
    "mouseViewMode": "qtvr",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
