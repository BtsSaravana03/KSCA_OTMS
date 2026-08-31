using OTMS.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.Web.Mvc;

public class FormService:IForm
{
    private readonly MasterDAL tms;
    public FormService(MasterDAL _tms)
    {
        tms = _tms;
    }

    public IList<FormList> GetForms(int Id = 0)
    {
        List<FormList> Forms = new List<FormList>();
        try
        {
            string Param = "";
            if (Id != 0)
            {
                Param = string.Format("WHERE AUTOID = {0}",Id);
            }
            DataTable dt = tms.GetDataTable(string.Format("SELECT * FROM TBL_FORMS {0}",Param));
            foreach(DataRow dr in dt.Rows)
            {
                Forms.Add(new FormList {
                    AutoId = Convert.ToInt32(dr["AUTOID"]),
                    FormJson = dr["FORMDATA"].ToString(),
                    Name = dr["NAME"].ToString(),
                    Category = dr["Category"].ToString()
                });
            }
            return Forms;
        }
        catch(Exception ex)
        {
            return Forms;
        }
       
    }
}