import{$ as e,B as t,M as n,U as r,q as i,t as a}from"./chunk-4N6VE7H7-hApk57Ow.js";import{t as o}from"./jsx-runtime-DrsGYkKi.js";import{t as s}from"./compiler-runtime-sqTnoGbC.js";import{t as c}from"./production-DFLfef9B.js";import{r as l}from"./CartDrawer-C3rMWj_x.js";import{i as u,n as d,r as f}from"./Text-C3cs2fqg.js";import{t as p}from"./Carousel-pKFrfvwh.js";import{t as m}from"./FeaturedCollections-CkGxNq-1.js";import{n as h,t as g}from"./Button-BNE-ceQY.js";import{t as _}from"./dist-Bq86L_Ek.js";import{t as v}from"./SanityImage--dglfrry.js";import{t as y}from"./FeaturedArticles-LzauSfof.js";import{n as b,r as x}from"./PortableText-vr2gLeEV.js";import{t as S}from"./HotPicks-VgEFODPM.js";import{t as C}from"./FocusCollection-CBz1MfX-.js";import{t as w}from"./groq-C1msyEQU.js";import{t as T}from"./collectionsFragment-Cj3B2Hf3.js";var E=e(i(),1),D=s(),O={root:`_root_iyurl_1`,carousel:`_carousel_iyurl_23`,content:`_content_iyurl_29`,"media-wrapper":`_media-wrapper_iyurl_36`,section:`_section_iyurl_45`,title:`_title_iyurl_62`,progress:`_progress_iyurl_1`,"video-wrapper":`_video-wrapper_iyurl_258`,"video-mobile":`_video-mobile_iyurl_260`,"video-desktop":`_video-desktop_iyurl_266`},k=o(),A=8e3;function j({hero:e}){let{selectedLocale:n}=t(`root`)??{},{pathPrefix:r}=n??{},[i,a]=(0,E.useState)(!1),o=f(`(min-width: 64rem)`),{slides:s}=e?.hero??{},c=o?s:s?.slice(0,1);return(0,k.jsx)(`section`,{className:O.root,children:(0,k.jsx)(p,{mousewheel:{forceToAxis:!0},className:O.carousel,slidesPerView:`auto`,autoplay:{delay:A,disableOnInteraction:!1,pauseOnMouseEnter:!0},effect:`fade`,pagination:{clickable:!0},loop:(c?.length??0)>1,style:{"--progress-duration":`${A/1e3}s`},onAutoplayPause:()=>{a(!0)},onAutoplayResume:()=>{a(!1)},"data-paused":i,children:c?.map((e,t)=>{let n=e.medias!==null,{title:i,image:a,medias:s,mediasMobile:f,link:p,linkReferences:m}=e??{},_=o?s?.[0]:f?.[0],y=a??(_?._type===`image`&&_.asset),b=(_?._type===`bunnyVideoMedias`||_?._type===`bunnyVideoMediasMobile`)&&_?.id,S=n?p:m;return(0,k.jsxs)(`section`,{className:O.section,"data-full-screen":n,children:[(0,k.jsxs)(`div`,{className:O[`media-wrapper`],children:[y&&(0,k.jsx)(v,{data:y,sizes:`(min-width: 120rem) 66.625rem, (min-width: 64rem) 55vw, 100vw`,loading:t===0?`eager`:`lazy`,fetchPriority:t===0?`high`:`low`,style:{width:`100%`,height:`100%`,aspectRatio:1}}),b&&(0,k.jsx)(x,{id:b})]}),(0,k.jsxs)(`div`,{className:O.content,"data-multiple":c?.length>1,children:[(0,k.jsx)(u,{size:o?`2xl`:`xl`,className:O.title,children:i}),m?._type===`reference`&&(0,k.jsx)(l,{handle:m?.product,variant:`row`}),S?.text&&(0,k.jsx)(g,{theme:`light`,asChild:!0,children:(0,k.jsx)(d,{to:`${r}${S?.url}`,className:O.link,children:(0,k.jsx)(h,{children:S?.text})})})]})]},e._key)})})})}var M=w`
  ...,
  asset-> {
    _id,
    altText
  }
`,N=w`
  _type,
  _key,
  "title": coalesce(
    title[language == $language][0].value,
    title[0].value
  ),
  "text": coalesce(
    text[language == $language][0].value,
    text[0].value
  )[] {
    ...
  },
  link {
    ${w`
  type,
  "url": select(
    page->_type == "collection" => "/collections/" + page->store.slug.current,
    page->_type == "home" => "/",
    page->_type == "product" => "/products/" + page->store.slug.current,
    // page->_type == "article" => "/articles/" + page->slug.current,
    page->_type == "page" => "/pages/" + page->slug.current,
    url
  ),
  email,
  "text": coalesce(
      text[language == $language][0].value,
      text[0].value
    )
`}
  },
  image {
    ${M}
  },
  imagePosition
`,P=w`
  _type,
  _key,
  collection-> {
    "handle": store.slug.current
  }
`,F=({matches:[e],loaderData:t})=>{let{seo:n}=t??{},{seo:r,translations:i}=e.loaderData??{};return c(r,{...n,title:n?.title??i.find(({id:e})=>e===`homepage`)?.message})??[]},I=r(function(){let e=(0,D.c)(15),r=t(`root`),i;e[0]===r?i=e[1]:(i=r??{},e[0]=r,e[1]=i);let{shop:o}=i,{hero:s,blocks:c,relatedArticles:l}=n(),u=o?.name,d;e[2]===u?d=e[3]:(d=(0,k.jsx)(_,{asChild:!0,children:(0,k.jsx)(`h1`,{children:u})}),e[2]=u,e[3]=d);let f;e[4]===s?f=e[5]:(f=(0,k.jsx)(j,{hero:s}),e[4]=s,e[5]=f);let p;e[6]===c?p=e[7]:(p=(0,k.jsx)(E.Suspense,{children:(0,k.jsx)(a,{resolve:c,children:R})}),e[6]=c,e[7]=p);let m;e[8]===l?m=e[9]:(m=(0,k.jsx)(E.Suspense,{children:(0,k.jsx)(a,{resolve:l,children:L})}),e[8]=l,e[9]=m);let h;return e[10]!==d||e[11]!==f||e[12]!==p||e[13]!==m?(h=(0,k.jsxs)(k.Fragment,{children:[d,f,p,m]}),e[10]=d,e[11]=f,e[12]=p,e[13]=m,e[14]=h):h=e[14],h});function L(e){return(0,k.jsx)(y,{relatedArticles:e?.relatedArticles})}function R(e){let{hotPicks:t,featuredCollections:n,editorialSection:r,focusCollection:i}=e??{};return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(S,{data:t}),(0,k.jsx)(m,{data:n}),(0,k.jsx)(b,{data:r}),(0,k.jsx)(C,{data:i})]})}w`
  *[_type == "home"][0] {
    _id,
    _type,
    hotPicks{
      ${T}
    },
    featuredCollections{
      ${T}
    },
    editorialSection {
      ${N}
    },
    focusCollection{
      ${P}
    }
  }
`;export{I as default,F as meta};