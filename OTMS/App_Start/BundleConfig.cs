using System.Web;
using System.Web.Optimization;

namespace OTMS
{
    public class BundleConfig
    {
        // For more information on bundling, visit https://go.microsoft.com/fwlink/?LinkId=301862
        public static void RegisterBundles(BundleCollection bundles)
        {
            bundles.Add(new ScriptBundle("~/bundles/jquery").Include(
                        "~/Scripts/jquery-{version}.js"));

            bundles.Add(new ScriptBundle("~/bundles/jqueryval").Include(
                        "~/Scripts/jquery.validate*"));

            // Use the development version of Modernizr to develop with and learn from. Then, when you're
            // ready for production, use the build tool at https://modernizr.com to pick only the tests you need.
            bundles.Add(new ScriptBundle("~/bundles/modernizr").Include(
                        "~/Scripts/modernizr-*"));

            bundles.Add(new ScriptBundle("~/bundles/bootstrap").Include(
                      "~/Scripts/bootstrap.js"));

            //bundles.Add(new StyleBundle("~/Content/css").Include(
            //          "~/Content/site.css",
            //          "~/Content/Navbar.css",
            //          "~/Content/darkmode.css"
            //          ));

            bundles.Add(new ScriptBundle("~/bundles/ApplicationScripts").Include(
                      "~/Scripts/main/App.js",
                      "~/Scripts/main/Master.js",
                      "~/Scripts/main/Coach.js",
                      "~/Scripts/main/Master.js",
                      "~/Scripts/main/VideoAnalyst.js",
                      "~/Scripts/main/CompMaster.js"));
        }
    }
}
