using System;
using System.Collections;
using System.Collections.Generic;
using System.Configuration;
using System.Data;
using System.Data.SqlClient;
using System.IO;
using System.Linq;
using System.Net;
using System.Web;
using System.Web.Mvc;

namespace OTMS.Models
{
    
    public class MasterDAL
    {
        #region Properties
        SqlConnection con;
        SqlDataAdapter Ada;
        SqlCommand Sqlcmd;
        DataSet Dset;
        DataTable Dt;
        string RetrunStr;
        string connectionString;
        #endregion

        public MasterDAL(string connectionString)
        {
            con = new SqlConnection(ConfigurationManager.ConnectionStrings[connectionString].ConnectionString);
            this.connectionString = connectionString;

        }
        private void GetConnection()
        {
            if (con.State == ConnectionState.Closed) con.Open();
        }
        /// <summary>
        /// Pass query to Execute
        /// </summary>
        /// <param name="Query">Query</param>
        /// <returns>Boolean</returns>
        public Boolean ExecuteQuery(String Query)
        {
            Boolean Result = false;
            try
            {
                GetConnection();
                Sqlcmd = new SqlCommand(Query, con);
                Sqlcmd.CommandTimeout = 0;
                Sqlcmd.ExecuteNonQuery();
                Result = true;
            }
            catch (Exception ex)
            {
                WriteToLog("Message : " + ex.Message);
                WriteToLog("Query : " + Query);
                con.Close();
                return Result;
            }
            finally
            {
                con.Close();
            }
            return Result;
        }
        /// <summary>
        /// Pass query to get DataTable
        /// </summary>
        /// <param name="Query">Query</param>
        /// <returns>DataTable</returns>
        public DataTable GetDataTable(string Query)
        {
            Dt = new DataTable();
            try
            {
                GetConnection();
                Sqlcmd = new SqlCommand(Query, con);
                Ada = new SqlDataAdapter(Sqlcmd);
                Ada.Fill(Dt);
            }
            catch (Exception ex)
            {
                WriteToLog("Message : " + ex.Message);
                WriteToLog("Query : " + Query);
                con.Close();
                return Dt;
            }
            finally
            {
                con.Close();
            }
            return Dt;
        }
        /// <summary>
        /// Pass query to get DataSet
        /// </summary>
        /// <param name="Query">Query</param>
        /// <returns>DataSet</returns>
        public DataSet GetDataSet(string Query)
        {
            Dset = new DataSet();
            try
            {
                GetConnection();
                Sqlcmd = new SqlCommand(Query, con);
                Sqlcmd.CommandTimeout = 500;
                Ada = new SqlDataAdapter(Sqlcmd);
                Ada.Fill(Dset);
            }
            catch (Exception ex)
            {
                WriteToLog("Message : " + ex.Message);
                WriteToLog("Query : " + Query);
                con.Close();
                return Dset;
            }
            finally
            {
                con.Close();
            }
            return Dset;
        }
        /// <summary>
        /// Pass query to get String
        /// </summary>
        /// <param name="Query">Query</param>
        /// <returns>string</returns>
        public String GetSingleValue(string Query)
        {
            RetrunStr = string.Empty;
            try
            {
                GetConnection();
                Sqlcmd = new SqlCommand(Query, con);
                Sqlcmd.CommandTimeout = 0;
                RetrunStr = Sqlcmd.ExecuteScalar().ToString();
            }
            catch (Exception ex)
            {
                WriteToLog("Message : " + ex.Message);
                WriteToLog("Query : " + Query);
                con.Close();
                return RetrunStr;
            }
            finally
            {
                con.Close();
            }
            return RetrunStr;
        }
        /// <summary>
        /// Pass query to get DateTime
        /// </summary>
        /// <param name="Query">Query</param>
        /// <returns>DateTime</returns>
        public DateTime GetDateTime(string Query)
        {
            DateTime DateTimeVal = DateTime.Now;
            try
            {
                GetConnection();
                Sqlcmd = new SqlCommand(Query, con);
                DateTimeVal = Convert.ToDateTime(Sqlcmd.ExecuteScalar());
            }
            catch (Exception ex)
            {
                WriteToLog("Message : " + ex.Message);
                WriteToLog("Query : " + Query);
                con.Close();
                return DateTimeVal;
            }
            finally
            {
                con.Close();
            }
            return DateTimeVal;
        }
        /// <summary>
        /// Pass SP name and hash table to get Dataset
        /// </summary>
        /// <param name="SpName">SpName</param>
        /// <param name="parameterstable">HashTable of parameters</param>
        /// <returns>DataSet</returns>
        public DataSet GetDatasetFromSP(string SpName, Hashtable parameterstable)
        {
            {
                try
                {
                    if (con.State == ConnectionState.Closed)
                        con.Open();

                    Sqlcmd = new SqlCommand(SpName, con);
                    Ada = new SqlDataAdapter(Sqlcmd);
                    Sqlcmd.CommandTimeout = 500;
                    Sqlcmd.CommandType = CommandType.StoredProcedure;
                    SqlParameter spType;
                    foreach (DictionaryEntry de in parameterstable)
                    {
                        spType = Sqlcmd.Parameters.AddWithValue(de.Key.ToString(), de.Value == "" ? DBNull.Value : de.Value);
                    }
                    Ada.Fill(Dset);
                    con.Close();
                    return Dset;
                }
                catch (Exception ex)
                {
                    WriteToLog("Message : " + ex.Message);
                    WriteToLog("Stack trace : " + ex.StackTrace);
                    con.Close();
                }
                return Dset;
            }
        }
        public void WriteToLog(string text)
        {
            try
            {
                string sTemp = System.Web.Hosting.HostingEnvironment.MapPath("~") + "\\Log\\" + DateTime.Now.ToString("yyyyMMdd") + "_log.txt";
                FileStream Fs = new FileStream(sTemp, FileMode.OpenOrCreate | FileMode.Append);
                StreamWriter st = new StreamWriter(Fs);
                string dttemp = DateTime.Now.ToString("[dd:MM:yyyy] [HH:mm:ss:ffff]"); //"[" + DateTime.Now.Day + ":" + DateTime.Now.Month + ":" + DateTime.Now.Year + "] [" + DateTime.Now.Hour + ":" + DateTime.Now.Minute + ":" + DateTime.Now.Second + ":" + DateTime.Now.Millisecond + "]";
                st.WriteLine(dttemp + "\t" + text);
                st.Close();
            }
            catch (Exception ex)
            {

            }
            // }
        }
    }

    public class DataLayer
    {
        #region VARIABLE DECLARATION

        #region "SQL VARIABLE"

        SqlConnection con;
        SqlDataAdapter Ada;
        SqlCommand Sqlcmd;
        DataSet Dset;
        DataTable Dt;


        #endregion

        Boolean TrueOrFalse;

        DBConnectionCls Objcon;
        string RetrunStr;
        #endregion
        // EXECUTE QUERY AND RETURN VALUE INTEGER FORMATE
        public string ExeQueryStr(string Query)
        {
            string BallId = "";
            Objcon = new DBConnectionCls();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                BallId = Sqlcmd.ExecuteScalar().ToString();
            }
            catch
            {
                return BallId;
            }
            finally
            {
                con.Close();
            }
            return BallId;
        }
        // EXECUTE QUERY AND RETURN VALUE INTEGER FORMATE
        public int ExeQueryStrDL(string Query)
        {
            Int32 BallId = 0;
            Objcon = new DBConnectionCls();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                BallId = int.Parse(Sqlcmd.ExecuteScalar().ToString());
            }
            catch
            {
                return BallId;
            }
            finally
            {
                con.Close();
            }
            return BallId;
        }
        // EXECUTE VALUE AND RETURN VALUE BOOLEAN TYPE
        public Boolean ExeQueryRetBooDL(String Query)
        {
            Boolean Result = false;
            Objcon = new DBConnectionCls();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                Sqlcmd.ExecuteNonQuery();
                Result = true;
            }
            catch
            {
                return Result;
            }
            finally
            {
                con.Close();
            }
            return Result;

        }
        public DataTable ExeQueryStrRetDTDL(string Query)
        {
            Objcon = new DBConnectionCls();
            Dt = new DataTable();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                //Sqlcmd.CommandTimeout = 300;
                Ada = new SqlDataAdapter(Sqlcmd);
                Ada.Fill(Dt);
            }
            catch
            {
                return Dt;
            }
            finally
            {
                con.Close();
            }
            return Dt;
        }
        public DataSet ExeQueryStrRetDsDL(string Query)
        {
            Objcon = new DBConnectionCls();
            Dset = new DataSet();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                Sqlcmd.CommandTimeout = 300;
                Ada = new SqlDataAdapter(Sqlcmd);
                Ada.Fill(Dset);
            }
            catch
            {
                return Dset;
            }
            finally
            {
                con.Close();
            }
            return Dset;
        }
        public String ExeQueryStrRetStrDL(string Query)
        {
            RetrunStr = string.Empty;
            Objcon = new DBConnectionCls();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                RetrunStr = Sqlcmd.ExecuteScalar().ToString();
            }
            catch
            {
                return RetrunStr;
            }
            finally
            {
                con.Close();
            }
            return RetrunStr;
        }
        // EXECUTE QUERY AND RETURN VALUE DATETIME FORMATE
        public DateTime ExeQueryStrRetDateDL(string Query)
        {
            DateTime DateTimeVal = DateTime.Now;
            Objcon = new DBConnectionCls();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                DateTimeVal = Convert.ToDateTime(Sqlcmd.ExecuteScalar());
            }
            catch
            {
                return DateTimeVal;
            }
            finally
            {
                con.Close();
            }
            return DateTimeVal;
        }

        public int ExeAffectDeleteDL(string Query)
        {
            int value = 0;
            Objcon = new DBConnectionCls();
            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                Sqlcmd = new SqlCommand(Query, con);
                value = Convert.ToInt32(Sqlcmd.ExecuteNonQuery());
            }
            catch
            {
                return value;
            }
            finally
            {
                con.Close();
            }
            return value;
        }
        public Boolean BulkCopyDL(string TableName, DataTable Dt)
        {
            Boolean RetBool = false;
            Dset = new DataSet();
            Objcon = new DBConnectionCls();

            try
            {
                con = Objcon.SqlConnectionDB();
                if (con.State == ConnectionState.Closed) con.Open();
                SqlBulkCopy Sqlbul = new SqlBulkCopy(con);
                Sqlbul.DestinationTableName = TableName;
                Sqlbul.WriteToServer(Dt);
                RetBool = true;
            }
            catch
            {
                return RetBool;
            }
            finally
            {
                con.Close();
            }
            return RetBool;
        }
    }
    public static class MyExtensions
    {
        public static List<Dictionary<string, object>> ToJson(this DataTable dt)
        {
            List<Dictionary<string, object>> parentRow;
            Dictionary<string, object> childRow;
            parentRow = new List<Dictionary<string, object>>();

            foreach (DataRow row in dt.Rows)
            {
                childRow = new Dictionary<string, object>();
                foreach (DataColumn col in dt.Columns)
                {
                    childRow.Add(col.ColumnName, row[col]);
                }
                parentRow.Add(childRow);
            }

            return parentRow;
        }
        public static List<Dictionary<string, object>>[] ToJson(this System.Data.DataSet ds)
        {
            List<Dictionary<string, object>>[] parentRow1 = new List<Dictionary<string, object>>[ds.Tables.Count];
            foreach (DataTable dt in ds.Tables)
            {

                List<Dictionary<string, object>> parentRow;
                Dictionary<string, object> childRow;
                parentRow = new List<Dictionary<string, object>>();


                foreach (DataRow row in dt.Rows)
                {
                    childRow = new Dictionary<string, object>();
                    foreach (DataColumn col in dt.Columns)
                    {
                        childRow.Add(col.ColumnName, row[col]);
                    }
                    parentRow.Add(childRow);
                }
                parentRow1[ds.Tables.IndexOf(dt)] = new List<Dictionary<string, object>>();
                parentRow1[ds.Tables.IndexOf(dt)] = parentRow;
            }

            return parentRow1;
        }
    }

    public class ApiResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; }
        public object Data { get; set; }

        public static ApiResponse Ok(object data = null, string message = "Request successful")
        {
            return new ApiResponse { Success = true, Message = message, Data = data };
        }

        public static ApiResponse Fail(string message, object data = null)
        {
            return new ApiResponse { Success = false, Message = message, Data = data };
        }
    }

}