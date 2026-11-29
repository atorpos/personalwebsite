import dynamic from 'next/dynamic'

const layouts = {
  About: dynamic(() => import(`@/layouts/About`)),
  Contact: dynamic(() => import(`@/layouts/Contact`)),
  Services: dynamic(() => import(`@/layouts/Services`)),
  Home: dynamic(() => import(`@/layouts/Home`)),
  'Home-2': dynamic(() => import(`@/layouts/Home-2`)),
  'Home-3': dynamic(() => import(`@/layouts/Home-3`)),
  'Home-4': dynamic(() => import(`@/layouts/Home-4`)),
  Post: dynamic(() => import(`@/layouts/Post`)),
  Blog: dynamic(() => import(`@/layouts/Blog`)),
  Projects: dynamic(() => import(`@/layouts/Projects`)),
  Product: dynamic(() => import(`@/layouts/Product`)),
  AppDocument: dynamic(() => import(`@/layouts/AppDocument`)),
  Photos: dynamic(() => import(`@/layouts/Photos`)),
  PhotoAlbum: dynamic(() => import(`@/layouts/PhotoAlbum`)),
  Photo: dynamic(() => import(`@/layouts/Photo`)),
  PhotoTag: dynamic(() => import(`@/layouts/PhotoTag`)),
  Fallback: dynamic(() => import(`@/layouts/Fallback`)),
  Blank: dynamic(() => import(`@/layouts/Blank`)),
  BlankCenter: dynamic(() => import(`@/layouts/BlankCenter`)),
}

export default layouts
