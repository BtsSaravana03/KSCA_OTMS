using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Models
{
    class DBConnectionCls
    {
        #region "DATA BASE VARIALBLE DECLARATION"
        public SqlConnection con;
        SqlDataAdapter Ada;
        SqlCommand SqlCmd;
        SqlCommandBuilder SqlCmdBld;
        #endregion

        #region "DATA BASE CONNECTION CODING"
        public SqlConnection SqlConnectionDB()
        {
            con = new SqlConnection(System.Configuration.ConfigurationManager.ConnectionStrings["OTMS"].ConnectionString);
            return con;
        }
        #endregion       
    }
}