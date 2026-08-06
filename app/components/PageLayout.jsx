import {Aside} from '~/components/Aside';
import {CartDrawer} from '~/components/CartDrawer';
import {Footer} from '~/components/Footer';
import {Header} from '~/components/Header';

/**
 * @param {PageLayoutProps} props
 */
export function PageLayout({children = null, header}) {
  return (
    <Aside.Provider>
      {header ? <Header /> : null}
      <main className="pt-[calc(var(--announcement-bar-h)_+_var(--header-h-mobile))] lg:pt-[calc(var(--announcement-bar-h)_+_var(--header-h-desktop))]">
        {children}
      </main>
      <Footer />
      <CartDrawer />
    </Aside.Provider>
  );
}

/**
 * @typedef {Object} PageLayoutProps
 * @property {React.ReactNode} [children]
 * @property {import('storefrontapi.generated').HeaderQuery} [header]
 */
